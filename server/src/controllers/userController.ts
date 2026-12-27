import { Request, Response } from 'express';
import mongoose from 'mongoose';
import { UserModel, UserDocument } from '../models/User';
import { ApiResponse } from '../types/api';
import { UserInput, UserOutput } from '../types/user';

interface IdParams {
  id: string;
}

function toUserOutput(user: UserDocument): UserOutput {
  return {
    _id: user._id.toString(),
    name: user.name,
    email: user.email,
    age: user.age
  };
}

export async function getUsers(
  _req: Request,
  res: Response<ApiResponse<UserOutput[]>>
): Promise<void> {
  const users = await UserModel.find();
  res.status(200).json({
    success: true,
    message: 'Users retrieved successfully',
    data: users.map(toUserOutput)
  });
}

export async function getUserById(
  req: Request<IdParams>,
  res: Response<ApiResponse<UserOutput | null>>
): Promise<void> {
  if (!mongoose.isValidObjectId(req.params.id)) {
    res.status(400).json({
      success: false,
      message: 'Invalid user id',
      data: null
    });
    return;
  }

  const user = await UserModel.findById(req.params.id);
  if (user === null) {
    res.status(404).json({
      success: false,
      message: 'User not found',
      data: null
    });
    return;
  }

  res.status(200).json({
    success: true,
    message: 'User retrieved successfully',
    data: toUserOutput(user)
  });
}

export async function createUser(
  req: Request<Record<string, never>, ApiResponse<UserOutput>, UserInput>,
  res: Response<ApiResponse<UserOutput>>
): Promise<void> {
  const created = await UserModel.create(req.body);
  res.status(201).json({
    success: true,
    message: 'User created successfully',
    data: toUserOutput(created)
  });
}

export async function updateUser(
  req: Request<IdParams, ApiResponse<UserOutput>, UserInput>,
  res: Response<ApiResponse<UserOutput | null>>
): Promise<void> {
  if (!mongoose.isValidObjectId(req.params.id)) {
    res.status(400).json({
      success: false,
      message: 'Invalid user id',
      data: null
    });
    return;
  }

  const updated = await UserModel.findByIdAndUpdate(
    req.params.id,
    { name: req.body.name, email: req.body.email, age: req.body.age },
    { new: true, runValidators: true }
  );

  if (updated === null) {
    res.status(404).json({
      success: false,
      message: 'User not found',
      data: null
    });
    return;
  }

  res.status(200).json({
    success: true,
    message: 'User updated successfully',
    data: toUserOutput(updated)
  });
}

export async function deleteUser(
  req: Request<IdParams>,
  res: Response<ApiResponse<UserOutput | null>>
): Promise<void> {
  if (!mongoose.isValidObjectId(req.params.id)) {
    res.status(400).json({
      success: false,
      message: 'Invalid user id',
      data: null
    });
    return;
  }

  const deleted = await UserModel.findByIdAndDelete(req.params.id);
  if (deleted === null) {
    res.status(404).json({
      success: false,
      message: 'User not found',
      data: null
    });
    return;
  }

  res.status(200).json({
    success: true,
    message: 'User deleted successfully',
    data: toUserOutput(deleted)
  });
}
