//const db = require('../config/database'); // Singleton DB connection
import connectDB from '../configuration/database';

import { Todo } from '../schema/todoSchema';
import { ITodo } from '../types/todo';

export default class TodoService {

  constructor() {
    connectDB();
  }

createTodo = async (todo: ITodo) => {
    try {
        const newTodo = new Todo({
            _id: todo._id,
            title: todo.title,
            description: todo.description,
            completed: todo.completed,
            createdAt: new Date(),
            updatedAt: new Date()
        });
    await newTodo.save()
    } catch (error) {
        throw new Error('Error creating todo: ' + error);
    }
};

getTodos = async () => {
    try {
        return Todo.find();
    } catch (error) {
        throw new Error('Error reteiving todos: ' + error);
    }
};

getTodoById = async (id: Number) => {
    try {
        console.log('Getting todo by id: ' + id);
        return Todo.findOne({ _id: id });
    } catch (error) {
        throw new Error('Error reteiving todo by id: ' + error);
    }
};

updateTodo = async (id: Number, title : String, description : String) => {
    try {
        return Todo.updateOne({ _id: id }, { title: title, description: description });
    } catch (error) {
        throw new Error('Error updating todo: ' + error);
    }
};

completeTodo = async (id: Number, completed: Boolean) => {
    try {
        return Todo.updateOne({ _id: id }, { completed: completed });
    } catch (error) {
        throw new Error('Error completing todo: ' + error);
    }
};

deleteTodo = async (id: Number) => {
    try {
        return Todo.deleteOne({ _id: id });
    } catch (error) {
        throw new Error('Error deleting todo: ' + error);
    }
};

}