import express from 'express';
import bodyParser from 'body-parser';
import { Socket } from 'net';
import { Server } from 'http';
import { requestLogger } from './middlewares/request-logger';
import { connection } from './utils/databaseConnection';
import productRoutes from './routes/product.routes'; // import route

export const app = express();

app.use(bodyParser.json());
app.use(requestLogger);

// Register all routes under `/api`
app.use('/api', productRoutes);

/**
 * Gracefully shuts down the server by closing all active connections and the server itself.
 * @param {Server} server - The HTTP server instance.
 * @param {Socket[]} connections - List of active connections to be closed.
 * @param {string} signal - The signal received that initiated the shutdown.
 */
export const shutdown = (server: Server, connections: Socket[], signal: string) => {
  console.log(`Received ${signal}. Closing server...`);
  server.close(() => {
    console.log('Server closed.');
    process.exit(0);
  });

  connections.forEach((socket) => socket.destroy());
};

const PORT = 8000;

export const bootstrap = async () => {
  await connection();

  const server = app.listen(PORT, () => {
    console.log(`Server is started on port ${PORT}`);
  });

  const connections: Socket[] = [];
  server.on('connection', (connection) => {
    connections.push(connection);
    connection.on('close', () => {
      const index = connections.indexOf(connection);
      if (index !== -1) connections.splice(index, 1);
    });
  });

  process.on('SIGTERM', () => shutdown(server, connections, 'SIGTERM'));
  process.on('SIGINT', () => shutdown(server, connections, 'SIGINT'));

  return server;
};
