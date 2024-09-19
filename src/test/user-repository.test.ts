import { AppDataSource } from '../typeorm.config';
import { createUser, getUser, updateUser, deleteUser, getAllUsers } from '../repository/user';
import { User } from '../entity/User';

describe('User Service', () => {
  beforeAll(async () => {
    await AppDataSource.initialize();
  });
  
  afterEach(async () => {
    await AppDataSource.getRepository(User).clear();
  });
  
  afterAll(async () => {
    await AppDataSource.destroy();
  });

  it('should create and get user by id', async () => {
    const createdUser = await createUser('Jane Doe', 'jane@example.com');
    const fetchedUser = await getUser(createdUser.id);

    expect(fetchedUser).toBeDefined();
    expect(fetchedUser?.name).toBe('Jane Doe');
    expect(fetchedUser?.email).toBe('jane@example.com');
  });

  it('should update an existing user', async () => {
    const createdUser = await createUser('John Doe', 'john@example.com');
    const updatedUser = await updateUser(createdUser.id, 'Johnny Doe', 'johnny@example.com');

    expect(updatedUser).toBeDefined();
    expect(updatedUser?.name).toBe('Johnny Doe');
    expect(updatedUser?.email).toBe('johnny@example.com');
  });

  it('should delete a user', async () => {
    const createdUser = await createUser('Alice Doe', 'alice@example.com');
    await deleteUser(createdUser.id);
    const fetchedUser = await getUser(createdUser.id);

    expect(fetchedUser).toBeNull();
  });

  it('should get all users', async () => {
    await createUser('User One', 'one@example.com');
    await createUser('User Two', 'two@example.com');
    const users = await getAllUsers();

    expect(users.length).toBe(2);
    expect(users[0].name).toBe('User One');
    expect(users[1].name).toBe('User Two');
  });
});