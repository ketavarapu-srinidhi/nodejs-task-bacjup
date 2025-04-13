import {ServerResponse} from 'http';

export const sendResponse = (res: ServerResponse, statusCode: number, data?: any) => {
    res.writeHead(statusCode);
    res.end(data ? JSON.stringify(data):"");
};

