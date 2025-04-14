// POST /api/users - creates new user (id = uuid)
// GET /api/users - returns a list of users stored
// DELETE /api/users/:userId - deletes a specific user by id
// GET /api/users/:userId/hobbies - returns list of hobbies added for user
// PATCH /api/users/:userId/hobbies - updates user hobbies

import { IncomingMessage, ServerResponse } from 'http';
import { parse } from 'url';
import { users } from '../data/users';
import { User } from '../types/user';
import { sendResponse } from '../utils/responseUtils.ts';
import { v4 as uuidv4 } from 'uuid';

let USERS: User[] = [...users];

export const handleUserRoutes = (req: IncomingMessage, res: ServerResponse) => {
  const parseUrl = parse(req.url!, true);
  const { pathname } = parseUrl;
  const method = req.method!;

  if (pathname === '/api/users' && method === 'POST') {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try {
        const { name, email } = JSON.parse(body);
        if (!name || !email) return sendResponse(res, 400, { error: 'Name and email are required' });

        const newUser: User = { id: uuidv4(), name, email, hobbies: [] };
        USERS.push(newUser);
        sendResponse(res, 201, newUser);
      } catch {
        sendResponse(res, 400, { error: 'Invalid JSON format' });
      }
    });
  } else if (pathname === '/api/users' && method === 'GET') {
    res.setHeader('Cache-Control', 'public, max-age=3600');
    sendResponse(res, 200, USERS);
  } else if (pathname?.startsWith('/api/users/') && method === 'DELETE') {
    const userId = pathname.split('/')[3];
    const index = USERS.findIndex((user) => user.id === userId);
    if (index === -1) return sendResponse(res, 404, { error: 'User not found' });

    USERS.splice(index, 1);
    sendResponse(res, 204);
  } else if (pathname?.startsWith('/api/users/') && pathname.endsWith('/hobbies') && method === 'GET') {
    const userId = pathname.split('/')[3];
    const user = USERS.find((u) => u.id === userId);
    if (!user) return sendResponse(res, 404, { error: 'User not found' });

    res.setHeader('Cache-Control', 'private, max-age=3600');
    sendResponse(res, 200, { hobbies: user.hobbies });
  } else if (pathname?.startsWith('/api/users/') && pathname.endsWith('/hobbies') && method === 'PATCH') {
    const userId = pathname.split('/')[3];
    let body = '';

    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try {
        const { hobbies } = JSON.parse(body);
        if (!Array.isArray(hobbies)) return sendResponse(res, 400, { error: 'Hobbies must be an array' });

        const user = USERS.find((u) => u.id === userId);
        if (!user) return sendResponse(res, 404, { error: 'User not found' });

        user.hobbies = Array.from(new Set([...user.hobbies, ...hobbies])); // Remove duplicates
        sendResponse(res, 200, { hobbies: user.hobbies });
      } catch {
        sendResponse(res, 400, { error: 'Invalid JSON format' });
      }
    });
  } else {
    sendResponse(res, 404, { error: 'Route not found' });
  }
};
