import { EventEmitter } from 'events';
import axios from 'axios';
 
export type Callback = (error: Error | null, data?: any) => void;
export type AsyncFunction = (url: string, cb: Callback) => void;
 
export class WithTime extends EventEmitter {
  async execute(asyncFunc: AsyncFunction, ...args: any[]): Promise<void> {
    this.emit('begin');
    console.time('Execution Time');
   
    asyncFunc(args[0], (error, data) => {
      console.timeEnd('Execution Time');
     
      if (error) {
        this.emit('error', error);
      } else {
        this.emit('data', data);
      }
     
      this.emit('end');
    });
  }
}
 
export const readFile: AsyncFunction = (url, cb) => {
  axios.get(url)
    .then((response) => cb(null, response.data))
    .catch((error) => cb(error));
};