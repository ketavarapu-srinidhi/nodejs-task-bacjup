import { AppDataSource } from '../typeorm.config';
import { User } from '../entity/User';

AppDataSource.initialize().then(async (dataSource) => {
  const userRepository = dataSource.getRepository(User);

  const users = [
    { name: 'Alice', email: 'alice@example.com' },
    { name: 'Bob', email: 'bob@example.com' },
    { name: 'Charlie', email: 'charlie@example.com' },
  ];

  await Promise.all(users.map(async (userData) => {
    const user = userRepository.create(userData);
    await userRepository.save(user);
  }));

  console.log('Users have been seeded');
  await dataSource.destroy();
}).catch((error) => console.log(error));
