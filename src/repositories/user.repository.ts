import { User } from "../types/user.types";
 
let users: User[] = [
  { id: "user1", username: "john_doe", email: "john@example.com", name: "John Doe", age: 30 },
  { id: "user2", username: "jane_smith", email: "jane@example.com", name: "Jane Smith", age: 25 }
];
 
export const UserRepository = {
  getAll: () => users,
 
  getById: (id: string) => users.find(u => u.id === id),
 
  add: (user: User) => {
    users.push(user);
    return user;
  },
 
  update: (id: string, updatedUser: User) => {
    const index = users.findIndex(u => u.id === id);
    if (index === -1) return null;
 
    users[index] = updatedUser;
    return users[index];
  },
 
  delete: (id: string) => {
    const index = users.findIndex(u => u.id === id);
    if (index === -1) return false;
 
    users.splice(index, 1);
    return true;
  },
 
  findByEmail: (email: string) => users.find(u => u.email === email),
  findByUsername: (username: string) => users.find(u => u.username === username)
};
 