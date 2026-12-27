import mongoose, { Document, Model, Schema } from 'mongoose';
import { UserInput } from '../types/user';

export interface UserDocument extends UserInput, Document {
  _id: mongoose.Types.ObjectId;
}

const userSchema = new Schema<UserDocument>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    age: { type: Number, required: true, min: 0 }
  },
  { collection: 'users', versionKey: false }
);

export const UserModel: Model<UserDocument> =
  mongoose.models.User ?? mongoose.model<UserDocument>('User', userSchema);
