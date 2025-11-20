import { Router } from 'express';
import TodoController from '../controllers/todoController';

const router = Router();

const todoController = new TodoController();
router.patch('/:id/done', todoController.completeTodo);
router.post('/', todoController.createTodo);
router.get('/', todoController.getTodoes);
router.put('/:id', todoController.updateTodo);
router.delete('/:id', todoController.deleteTodo);
export default router;