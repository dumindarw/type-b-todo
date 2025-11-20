import { Request, Response, NextFunction } from 'express';
import { todoes, ITodo } from '../types/todo';
import TodoService from '../service/todoService';


export default class TodoController {

    todoService : TodoService;

    constructor() {
        this.todoService = new TodoService();
    }

createTodo = (req: Request, res: Response, next: NextFunction) => {
 
    const { title, description, completed } = req.body;
    const newTodo: ITodo = { _id: Date.now(), title, description, completed, createdAt: new Date(), updatedAt: new Date() };
    this.todoService.createTodo(newTodo).then((result) => {
        console.log('Todo created successfully' + result);
        res.status(201).json(newTodo);
    }).catch((error) => {
        next(error);
    });
    
};

 getTodoes = (req: Request, res: Response, next: NextFunction) => {
  this.todoService.getTodos().then((todos) => {
        res.json(todos);
    }).catch(error => {
        next(error);
    });
};


  updateTodo = (req: Request, res: Response, next: NextFunction) => {
  
    const { title, description } = req.body;
    const id = parseInt(req.params.id, 10);
    this.todoService.getTodoById(id).then((todo) => {
        if (!todo) {
            res.status(404).json({ message: 'Todo not found' });
            return;
        } else {
            this.todoService.updateTodo(id, title, description).then(() => {
                res.json({ message: 'Todo updated successfully' });
            }).catch((error) => {        
                next(error);
            });
        }
    }).catch((error) => {
        next(error);
    });
    

};

  completeTodo = (req: Request, res: Response, next: NextFunction) => {
  
    const id = parseInt(req.params.id, 10);
    const { completed } = req.body;

    this.todoService.getTodoById(id).then((todo) => {
        if (!todo) {
            res.status(404).json({ message: 'Todo not found' });
            return;
        } else {
            this.todoService.completeTodo(id, completed).then(() => {
                res.json({ message: 'Todo updated successfully' });
            }).catch((error) => {        
                next(error);
            });
        }
    }).catch((error) => {
        next(error);
    });

};

 deleteTodo = (req: Request, res: Response, next: NextFunction) => {

    const id = parseInt(req.params.id, 10);
    this.todoService.getTodoById(id).then((todo) => {
        if (!todo) {
            res.status(404).json({ message: 'Todo not found' });
            return;
        } else {
            this.todoService.deleteTodo(id).then(() => {
                res.json({ message: 'Todo deleted successfully' });
            }).catch((error) => {        
                next(error);
            });
        }
    }).catch((error) => {
        next(error);
    });
  
};

}


