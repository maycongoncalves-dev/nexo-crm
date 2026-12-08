import { useState, useEffect, useCallback } from 'react';
import {
  initialClients,
  initialDeals,
  initialTasks,
  initialEvents,
  initialUser,
} from '../data/initialData';

const STORAGE_KEY = 'nexo-crm-data-v1';

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (_) {}
  return null;
}

function save(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (_) {}
}

const defaultData = () => ({
  clients: initialClients,
  deals: initialDeals,
  tasks: initialTasks,
  events: initialEvents,
  user: initialUser,
});

export function useStore() {
  const [data, setData] = useState(() => load() || defaultData());

  useEffect(() => {
    save(data);
  }, [data]);

  const update = useCallback((key, value) => {
    setData((prev) => ({ ...prev, [key]: typeof value === 'function' ? value(prev[key]) : value }));
  }, []);

  const restoreDemo = useCallback(() => {
    const fresh = defaultData();
    setData(fresh);
    save(fresh);
  }, []);

  // Clients
  const addClient = (client) =>
    update('clients', (list) => [...list, { ...client, id: 'c' + Date.now(), createdAt: new Date().toISOString().slice(0, 10) }]);
  const updateClient = (id, patch) =>
    update('clients', (list) => list.map((c) => (c.id === id ? { ...c, ...patch } : c)));
  const deleteClient = (id) =>
    update('clients', (list) => list.filter((c) => c.id !== id));

  // Deals
  const addDeal = (deal) =>
    update('deals', (list) => [...list, { ...deal, id: 'd' + Date.now(), createdAt: new Date().toISOString().slice(0, 10) }]);
  const updateDeal = (id, patch) =>
    update('deals', (list) => list.map((d) => (d.id === id ? { ...d, ...patch } : d)));
  const deleteDeal = (id) =>
    update('deals', (list) => list.filter((d) => d.id !== id));
  const moveDeal = (id, stage) => updateDeal(id, { stage });

  // Tasks
  const addTask = (task) =>
    update('tasks', (list) => [...list, { ...task, id: 't' + Date.now(), createdAt: new Date().toISOString().slice(0, 10), status: task.status || 'pendente' }]);
  const updateTask = (id, patch) =>
    update('tasks', (list) => list.map((t) => (t.id === id ? { ...t, ...patch } : t)));
  const deleteTask = (id) =>
    update('tasks', (list) => list.filter((t) => t.id !== id));
  const toggleTask = (id) =>
    update('tasks', (list) =>
      list.map((t) => (t.id === id ? { ...t, status: t.status === 'concluida' ? 'pendente' : 'concluida' } : t))
    );

  // Events
  const addEvent = (event) =>
    update('events', (list) => [...list, { ...event, id: 'e' + Date.now() }]);
  const updateEvent = (id, patch) =>
    update('events', (list) => list.map((e) => (e.id === id ? { ...e, ...patch } : e)));
  const deleteEvent = (id) =>
    update('events', (list) => list.filter((e) => e.id !== id));

  const updateUser = (patch) => update('user', (u) => ({ ...u, ...patch }));

  return {
    ...data,
    addClient,
    updateClient,
    deleteClient,
    addDeal,
    updateDeal,
    deleteDeal,
    moveDeal,
    addTask,
    updateTask,
    deleteTask,
    toggleTask,
    addEvent,
    updateEvent,
    deleteEvent,
    updateUser,
    restoreDemo,
  };
}
