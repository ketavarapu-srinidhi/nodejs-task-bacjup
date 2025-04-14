import { v4 as uuidv4 } from 'uuid';

interface User {
  id: string;
  name: string;
  email: string;
  hobbies: string[];
}

import {users} from '../data/users';

export const createUser = (name: string, email: string): User => {
  const newUser: User = {
    id: uuidv4(),
    name,
    email,
    hobbies: [],
  };
  users.push(newUser);
  return newUser;
};

export const getUsers = (): User[] => users;

export const getUserById = (id: string): User | undefined => users.find((user) => user.id === id);

export const deleteUserById = (id: string): boolean => {
  const index = users.findIndex((user) => user.id === id);
  if (index != -1) {
    users.splice(index, 1);
    return true;
  }
  return false;
};

export const updateUserHobbies = (id: string, hobbiesToAdd: string[]): User | undefined => {
  const user = getUserById(id);
  if (user) {
    user.hobbies = [...new Set([...user.hobbies, ...hobbiesToAdd])];
  }
  return user;
};
