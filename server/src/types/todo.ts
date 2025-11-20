export interface ITodo {
  _id: number;
  title: string;
  description: string;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export let todoes: ITodo[] = [];