import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { tasksApi } from '../api/client.js';

const TasksContext = createContext(null);

export function TasksProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionError, setActionError] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setTasks(await tasksApi.list());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  async function addTask(data) {
    const created = await tasksApi.create(data);
    setTasks((prev) => [...prev, created]);
    return created;
  }

  async function updateTask(id, data) {
    const saved = await tasksApi.update(id, data);
    setTasks((prev) => prev.map((t) => (t.id === id ? saved : t)));
    return saved;
  }

  async function moveTask(id, status) {
    setActionError(null);
    try {
      const saved = await tasksApi.patch(id, { status });
      setTasks((prev) => prev.map((t) => (t.id === id ? saved : t)));
    } catch (e) {
      setActionError(e.message);
    }
  }

  async function removeTask(id) {
    setActionError(null);
    try {
      await tasksApi.remove(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (e) {
      setActionError(e.message);
    }
  }

  const value = {
    tasks,
    loading,
    error,
    actionError,
    reload: load,
    addTask,
    updateTask,
    moveTask,
    removeTask,
  };

  return <TasksContext.Provider value={value}>{children}</TasksContext.Provider>;
}

export function useTasks() {
  const ctx = useContext(TasksContext);
  if (!ctx) throw new Error('useTasks must be used inside <TasksProvider>');
  return ctx;
}