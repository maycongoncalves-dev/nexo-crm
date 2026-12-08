import { Routes, Route, Navigate } from 'react-router-dom';
import { useStore } from './hooks/useStore';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Clients from './pages/Clients';
import Deals from './pages/Deals';
import Tasks from './pages/Tasks';
import Calendar from './pages/Calendar';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
import { useState, useCallback } from 'react';

export default function App() {
  const store = useStore();
  const [toasts, setToasts] = useState([]);

  const toast = useCallback((message, type = 'success') => {
    const id = Date.now();
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  }, []);

  return (
    <>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard store={store} />} />
          <Route path="/clientes" element={<Clients store={store} toast={toast} />} />
          <Route path="/negociacoes" element={<Deals store={store} toast={toast} />} />
          <Route path="/tarefas" element={<Tasks store={store} toast={toast} />} />
          <Route path="/agenda" element={<Calendar store={store} toast={toast} />} />
          <Route path="/relatorios" element={<Reports store={store} />} />
          <Route path="/configuracoes" element={<Settings store={store} toast={toast} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
      <div className="toast-container">
        {toasts.map((t) => (
          <div key={t.id} className={`toast ${t.type}`}>
            {t.message}
          </div>
        ))}
      </div>
    </>
  );
}
