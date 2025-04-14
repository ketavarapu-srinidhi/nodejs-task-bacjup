import { ServerResponse } from 'http';

export const sendJSONResponse = (res: ServerResponse, data: object) => {
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(data));
};
