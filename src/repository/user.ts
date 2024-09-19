import { AppDataSource } from '../typeorm.config';
import { User } from '../entity/User';

export async function createUser(name: string, email: string): Promise<User> {
  const userRepository = AppDataSource.getRepository(User);
  const user = userRepository.create({ name, email });
  return userRepository.save(user);
}

export async function updateUser(id: number, name: string, email: string): Promise<User | null> {
  const userRepository = AppDataSource.getRepository(User);
  const user = await userRepository.findOneBy({ id });
  if (!user) {
    throw new Error("No user with such id")
  }
  user.name = name;
  user.email = email;
  await userRepository.save(user);

  return user;
}

export async function getUser(id: number): Promise<User | null> {
  const userRepository = AppDataSource.getRepository(User);
  return userRepository.findOneBy({ id });
}

export async function deleteUser(id: number): Promise<void> {
  const userRepository = AppDataSource.getRepository(User);
  await userRepository.delete(id);
}

export async function getAllUsers(): Promise<User[]> {
  const userRepository = AppDataSource.getRepository(User);
  return userRepository.find();
}
