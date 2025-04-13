import http, { IncomingMessage, ServerResponse } from 'http';
import { users } from './data/users';
import { User, Hobbies, UserResponse, HobbiesResponse, UserPartial } from './types/user';
import { v4 as uuidv4 } from 'uuid';

const PORT = process.env.PORT || 8000;

const parseBody = (req: IncomingMessage): Promise<any> => {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', chunk => {
      data += chunk;
    });
    req.on('end', () => {
      try {
        resolve(JSON.parse(data));
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', err => reject(err));
  });
};

const sendJson = (res: ServerResponse, statusCode: number, data: any, headers?: Record<string, string>) => {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json',
    ...(headers || {}),
  });
  res.end(JSON.stringify(data));
};

const server = http.createServer(async (req, res) => {
  const method = req.method;
  const url = req.url || '';

  if (url === '/api/users' && method === 'GET') {
    const response: UserResponse[] = users.map((user) => ({
      user: { id: user.id, name: user.name, email: user.email },
      links: {
        self: `/api/users/${user.id}`,
        hobbies: `/api/users/${user.id}/hobbies`
      }
    }));
    return sendJson(res, 200, response, { 'Cache-Control': 'public, max-age=3600' });
  }

  if (url === '/api/users' && method === 'POST') {
    try {
      const body: UserPartial = await parseBody(req);
      if (!body.name || !body.email) return sendJson(res, 400, { error: 'Name and email are required' });

      const newUser: User = {
        id: uuidv4(),
        name: body.name,
        email: body.email,
        hobbies: [],
      };
      users.push(newUser);

      const response: UserResponse = {
        user: { id: newUser.id, name: newUser.name, email: newUser.email },
        links: {
          self: `/api/users/${newUser.id}`,
          hobbies: `/api/users/${newUser.id}/hobbies`,
        },
      };
      return sendJson(res, 201, response);
    } catch {
      return sendJson(res, 400, { error: 'Invalid JSON' });
    }
  }

  const userIdMatch = url.match(/^\/api\/users\/([a-zA-Z0-9-]+)$/);
  if (userIdMatch && method === 'DELETE') {
    const userId = userIdMatch[1];
    const index = users.findIndex((u) => u.id === userId);
    if (index === -1) return sendJson(res, 404, { error: 'User not found' });

    users.splice(index, 1);
    return sendJson(res, 204, {});
  }

  const hobbiesMatch = url.match(/^\/api\/users\/([a-zA-Z0-9-]+)\/hobbies$/);
  if (hobbiesMatch && method === 'GET') {
    const userId = hobbiesMatch[1];
    const user = users.find(u => u.id === userId);
    if (!user) return sendJson(res, 404, { error: 'User not found' });

    const response: HobbiesResponse = {
      hobbies: user.hobbies,
      links: {
        self: `/api/users/${user.id}/hobbies`,
        user: `/api/users/${user.id}`,
      }
    };
    return sendJson(res, 200, response, { 'Cache-Control': 'private, max-age=3600' });
  }

  if (hobbiesMatch && method === 'PATCH') {
    const userId = hobbiesMatch[1];
    const user = users.find(u => u.id === userId);
    if (!user) return sendJson(res, 404, { error: 'User not found' });

    try {
      const body = await parseBody(req);
      const newHobbies: Hobbies = Array.isArray(body.hobbies) ? body.hobbies : [];
      const updated = Array.from(new Set([...user.hobbies, ...newHobbies]));

      user.hobbies = updated;

      const response: HobbiesResponse = {
        hobbies: updated,
        links: {
          self: `/api/users/${user.id}/hobbies`,
          user: `/api/users/${user.id}`
        }
      };
      return sendJson(res, 200, response);
    } catch {
      return sendJson(res, 400, { error: 'Invalid JSON' });
    }
  }

  return sendJson(res, 404, { error: 'Route not found' });
});

// for local development use "npm run start:dev" command
server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
