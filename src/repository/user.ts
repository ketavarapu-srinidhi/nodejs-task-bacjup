import User from '../models/User';

export async function createUser(name: string, email: string) {
  const user = new User({ name, email });
  return await user.save();
}

export async function getUser(id: string) {
  return await User.findById(id);
}

export async function getAllUsers() {
  return await User.find();
}

export async function updateUser(id: string, name: string, email: string) {
  return await User.findByIdAndUpdate(id, { name, email }, { new: true });
}

export async function deleteUser(id: string) {
  return await User.findByIdAndDelete(id);
}

export async function deleteAllUsers() {
  return await User.deleteMany({});
}