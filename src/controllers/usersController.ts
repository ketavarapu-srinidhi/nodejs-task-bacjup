import { IncomingMessage, ServerResponse } from 'http';
import { createUser, getUsers, getUserById, deleteUserById, updateUserHobbies } from '../models/usersModel';
import { sendJSONResponse } from '../utils/responseUtils.ts';

export const handlePostUser = (req: IncomingMessage, res: ServerResponse) => {
  let body = '';
  req.on('data', (chunk) => {
    body += chunk.toString();
  });

  req.on('end', () => {
    const { name, email } = JSON.parse(body);
    const newUser = createUser(name, email);
    const formateduser = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
    };

    res.statusCode = 201;
    sendJSONResponse(res, {
      data: {
        user: formateduser,
        links: { self: `/api/users/${newUser.id}`, hobbies: `/api/users/${newUser.id}/hobbies` },
      },
      error: null,
    });
  });
};

export const handleGetUsers = (req: IncomingMessage, res: ServerResponse) => {
  const users = getUsers().map((user: { name: string; id: string; email: string }) => ({
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
    links: { self: `/api/users/${user.id}`, hobbies: `/api/users/${user.id}/hobbies` },
  }));

  res.setHeader('Cache-Control', 'public, max-age=3600');
  sendJSONResponse(res, { data: users, error: null });
};

export const handleDeleteUser = (req: IncomingMessage, res: ServerResponse, userId: string) => {
  const success = deleteUserById(userId);
  if (success) {
    sendJSONResponse(res, { data: { success: true }, error: null });
  } else {
    res.statusCode = 404;
    sendJSONResponse(res, { data: null, error: `User with id ${userId} doesn't exist` });
  }
};

export const handleGetUserHobbies = (req: IncomingMessage, res: ServerResponse, userId: string) => {
  const user = getUserById(userId);

  if (user) {
    res.setHeader('Cache-Control', 'private, max-age=3600');
    sendJSONResponse(res, {
      data: { hobbies: user.hobbies, links: { self: `/api/users/${userId}/hobbies`, user: `/api/users/${userId}` } },
      error: null,
    });
  } else {
    res.statusCode = 404;
    sendJSONResponse(res, { data: null, error: `User with id ${userId} doesn't exist` });
  }
};

// eslint-disable-next-line max-len
export const handlePatchUserHobbies = (req: IncomingMessage, res: ServerResponse, userId: string) => {
  let body = '';
  req.on('data', (chunk) => {
    body += chunk.toString();
  });

  req.on('end', () => {
    const { hobbies } = JSON.parse(body);
    const updatedUser = updateUserHobbies(userId, hobbies);

    if (updatedUser) {
      sendJSONResponse(res, {
        data: {
          user: {
            id: updatedUser.id,
            name: updatedUser.name,
            email: updatedUser.email,
          },
          links: { self: `/api/users/${userId}`, hobbies: `/api/users/${userId}/hobbies` },
        },
        error: null,
      });
    } else {
      res.statusCode = 404;
      sendJSONResponse(res, { data: null, error: `User with id ${userId} doesn't exist` });
    }
  });
};
