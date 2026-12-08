import { NavLink } from 'react-router-dom';
import { useState } from 'react';
import {
  LayoutDashboard,
  Users,
  Kanban,
  CheckSquare,
  Calendar,
  BarChart3,
  Settings,
  Menu,
  Moon,
  Sun,
} from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

const links = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/clientes', icon: Users, label: 'Clientes' },
  { to: '/negociacoes', icon: Kanban, label: 'Negociações' },
  { to: '/tarefas', icon: CheckSquare, label: 'Tarefas' },
  { to: '/agenda', icon: Calendar, label: 'Agenda' },
  { to: '/relatorios', icon: BarChart3, label: 'Relatórios' },
  { to: '/configuracoes', icon: Settings, label: 'Configurações' },
];

export default function Layout({ children }) {
  const [open, setOpen] = useState(false);
  const { theme, toggle } = useTheme();

  return (
    <div className="app">
      <div className={`sidebar-overlay ${open ? 'open' : ''}`} onClick={() => setOpen(false)} />
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="8" fill="#3978E8" />
            <path d="M8 20L14 10L18 16L24 8" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          NEXO <span>CRM</span>
        </div>
        <nav className="sidebar-nav">
          {links.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
              onClick={() => setOpen(false)}
            >
              <Icon size={18} strokeWidth={1.8} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">
          <p style={{ marginBottom: 6 }}>Dados armazenados localmente neste navegador</p>
          <p>
            Desenvolvido por{' '}
            <a href="https://krythostechnologies.vercel.app/" target="_blank" rel="noopener noreferrer">
              KRYTHOS Technologies
            </a>
          </p>
        </div>
      </aside>
      <div className="main">
        <header
          style={{
            height: 'var(--header-h)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 1.25rem',
            borderBottom: '1px solid var(--border)',
            background: 'var(--panel)',
            position: 'sticky',
            top: 0,
            zIndex: 20,
          }}
        >
          <button className="menu-toggle btn-icon" onClick={() => setOpen(true)} aria-label="Abrir menu">
            <Menu size={22} />
          </button>
          <div style={{ flex: 1 }} />
          <button className="btn-icon" onClick={toggle} aria-label="Alternar tema" title="Alternar tema">
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </header>
        <div className="page">{children}</div>
      </div>
    </div>
  );
}
