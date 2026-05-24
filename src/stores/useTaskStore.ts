import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Priority = "low" | "medium" | "high";
export type Status = "todo" | "inProgress" | "done";

export type Task = {
  id: string;
  title: string;
  course: string;
  date: string;
  priority: Priority;
  status: Status;
};

interface TaskState {
  tasksByUser: Record<string, Task[]>;
  addTask: (userId: string, task: Omit<Task, 'id'>) => void;
  deleteTask: (userId: string, id: string) => void;
  updateTaskStatus: (userId: string, id: string, status: Status) => void;
}

export const useTaskStore = create<TaskState>()(
  persist(
    (set) => ({
      tasksByUser: {},
      addTask: (userId, task) => set((state) => {
        const userTasks = state.tasksByUser[userId] || [];
        return { 
          tasksByUser: {
            ...state.tasksByUser,
            [userId]: [...userTasks, { ...task, id: Math.random().toString(36).substring(2, 9) }]
          }
        };
      }),
      deleteTask: (userId, id) => set((state) => {
        const userTasks = state.tasksByUser[userId] || [];
        return { 
          tasksByUser: {
            ...state.tasksByUser,
            [userId]: userTasks.filter(t => t.id !== id)
          }
        };
      }),
      updateTaskStatus: (userId, id, status) => set((state) => {
        const userTasks = state.tasksByUser[userId] || [];
        return {
          tasksByUser: {
            ...state.tasksByUser,
            [userId]: userTasks.map(t => t.id === id ? { ...t, status } : t)
          }
        };
      }),
    }),
    {
      name: 'studysync-tasks',
    }
  )
);
