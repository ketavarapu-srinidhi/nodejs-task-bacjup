import http from 'http';
import {
  handlePostUser,
  handleGetUsers,
  handleDeleteUser,
  handleGetUserHobbies,
  handlePatchUserHobbies,
} from './controllers/usersController';

const PORT = 8000;

const server = http.createServer((req, res) => {
  const [_, api, users, userId, hobbies] = req.url?.split('/') || [];

  if (req.method === 'POST' && req.url === '/api/users') {
    handlePostUser(req, res);
  } else if (req.method === 'GET' && req.url === '/api/users') {
    handleGetUsers(req, res);
  } else if (req.method === 'DELETE' && users === 'users' && userId) {
    handleDeleteUser(req, res, userId);
  } else if (req.method === 'GET' && users === 'users' && userId && hobbies === 'hobbies') {
    handleGetUserHobbies(req, res, userId);
  } else if (req.method === 'PATCH' && users === 'users' && userId && hobbies === 'hobbies') {
    handlePatchUserHobbies(req, res, userId);
  } else {
    res.statusCode = 404;
    res.end('Not Found');
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});
