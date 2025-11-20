import express from 'express';
import todoRoutes from './routes/todoRoutes';
import { errorHandler } from './middlewares/errorHandler';
import cors from 'cors';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/todoes', todoRoutes);

app.use(errorHandler);

export default app;