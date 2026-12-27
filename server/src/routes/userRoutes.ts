import { Router } from 'express';
import {
  createUser,
  deleteUser,
  getUserById,
  getUsers,
  updateUser
} from '../controllers/userController';

export const userRouter: Router = Router();

userRouter.get('/', getUsers);
userRouter.get('/getUser/:id', getUserById);
userRouter.post('/createUser', createUser);
userRouter.put('/updateUser/:id', updateUser);
userRouter.delete('/deleteUser/:id', deleteUser);
