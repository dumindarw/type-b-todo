import { Schema, model, connect } from 'mongoose';
import { ITodo } from '../types/todo';

const todoSchema = new Schema<ITodo>({
  _id: { type: Number, required: true },
  title: { type: String, required: true },
  description: { type: String, required: false },
  completed: { type: Boolean, required: true },
  createdAt: { type: Date, default: Date.now, required: true },
  updatedAt: { type: Date, default: Date.now, required: true }
});

export const Todo = model<ITodo>('Todo', todoSchema);