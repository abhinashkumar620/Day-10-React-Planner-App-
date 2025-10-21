import { create } from "zustand";
import { persist } from "zustand/middleware";
export const usePlanner = create(
  persist(
    (set) => ({
      task: [],
      addtask: (payload) =>
        set((state) => ({
          task: [...state.task, payload],
        })),
      deleteTask: (id) =>
        set((state) => ({
          task: state.task.filter((task) => task.id !== id),
        })),
      updateStatus: (id, status) =>
        set((state) => ({
          task: state.task.map((task) =>
            task.id === id ? { ...task, status } : task
          ),
        })),
      deleteAllTask: () =>
        set(() => ({
          task: [],
        })),
      updateTask: (updatedTask) =>
        set((state) => ({
          task: state.task.map((t) =>
            t.id === updatedTask.id ? { ...t, ...updatedTask } : t
          ),
        })),
    }),
    { name: "planner" }
  )
);