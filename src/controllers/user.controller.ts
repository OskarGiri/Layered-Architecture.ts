import { Request, Response } from "express";
import { UserService } from "../services/user.service";
 
export const UserController = {
 
  getAllUsers: (req: Request, res: Response) => {
    const users = UserService.getUsers();
    res.json(users);
  },
 
  getUser: (req: Request, res: Response) => {
    const user = UserService.getUserById(req.params.id);
 
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
 
    res.json(user);
  },
 
  createUser: (req: Request, res: Response) => {
    const user = UserService.createUser(req.body);
 
    if (!user) {
      return res.status(409).json({ error: "User already exists" });
    }
 
    res.status(201).json(user);
  },
 
  updateUser: (req: Request, res: Response) => {
    const user = UserService.updateUser(req.params.id, req.body);
 
    if (!user) {
      return res.status(404).json({ error: "User not found" });
    }
 
    res.json(user);
  },
 
  deleteUser: (req: Request, res: Response) => {
    const success = UserService.deleteUser(req.params.id);
 
    if (!success) {
      return res.status(404).json({ error: "User not found" });
    }
 
    res.status(204).send();
  }
};
 