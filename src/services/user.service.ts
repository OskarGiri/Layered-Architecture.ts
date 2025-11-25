
import { UserRepository } from "../repositories/user.repository";
import { CreateUserDTO, UpdateUserDTO } from "../dtos/user.dto";
import { User } from "../types/user.types";
 
export const UserService = {
 
  getUsers: () => {
    return UserRepository.getAll();
  },
 
  getUserById: (id: string) => {
    return UserRepository.getById(id);
  },
 
  createUser: (data: CreateUserDTO) => {
 
    if (
      UserRepository.getById(data.id) ||
      UserRepository.findByEmail(data.email) ||
      UserRepository.findByUsername(data.username)
    ) {
      return null;
    }
 
    const newUser: User = {
      id: data.id,
      username: data.username,
      email: data.email,
      name: data.name,
      age: data.age || null
    };
 
    return UserRepository.add(newUser);
  },
 
  updateUser: (id: string, data: UpdateUserDTO) => {
    const existing = UserRepository.getById(id);
    if (!existing) return null;
 
    const updatedUser: User = {
    id,
    username: data.username,
    email: data.email,
    name: data.name,
    age: data.age || existing.age
    };
 
    return UserRepository.update(id, updatedUser);
  },
 
  deleteUser: (id: string) => {
    return UserRepository.delete(id);
  }
};
 
 