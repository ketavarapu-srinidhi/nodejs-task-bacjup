import { StringLiteral } from "typescript";

export interface User {
  id: string;
  name:string;
  email:string;
  hobbies: string[];
}

export interface HobbiesUpdateRequest {
  hobbies: string[];
}
