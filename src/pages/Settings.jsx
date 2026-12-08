import { useTheme } from '../hooks/useTheme';
import { Moon, Sun, RefreshCw, User, Info } from 'lucide-react';

export default function Settings({ store, toast }) {
  const { user, updateUser, restoreDemo } = store;
  const { theme, setTheme } = useTheme();

  const handleRestore = () => {
    if (window.confirm('Isso irá restaurar todos os dados demonstrativos e descartar alterações locais. Continuar?')) {
      restoreDemo();
      toast('Dados demonstrativos restaurados');
    }
  };

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Configurações</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: 4 }}>
            Preferências e informações do sistema
          </p>
        </div>
      </div>

      <div style={{ display: 'grid', gap: '1.25rem', maxWidth: 640 }}>
        <div className="card">
          <h3 style={{ fontSize: '0.95rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: 8 }}>
            <User size={18} /> Perfil demonstrativo
          </h3>
          <div className="form-group">
            <label>Nome</label>
            <input
              className="form-control"
              value={user.name}
              onChange={(e) => updateUser({ name: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>E-mail</label>
            <input
              className="form-control"
              value={user.email}
              onChange={(e) => updateUser({ email: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Cargo</label>
            <input
              className="form-control"
              value={user.role}
              onChange={(e) => updateUser({ role: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Empresa</label>
            <input
              className="form-control"
              value={user.company}
              onChange={(e) => updateUser({ company: e.target.value })}
            />
          </div>
        </div>

        <div className="card">
          <h3 style={{ fontSize: '0.95rem', marginBottom: '1rem' }}>Aparência</h3>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button
              className={`btn ${theme === 'dark' ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setTheme('dark')}
            >
              <Moon size={16} /> Escuro
            </button>
            <button
              className={`btn ${theme === 'light' ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setTheme('light')}
            >
              <Sun size={16} /> Claro
            </button>
          </div>
        </div>

        <div className="card">
          <h3 style={{ fontSize: '0.95rem', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Info size={18} /> Sobre o ambiente demonstrativo
          </h3>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.65, marginBottom: '1rem' }}>
            Esta é uma versão demonstrativa do NEXO CRM. Os dados cadastrados são armazenados
            localmente no navegador por meio do LocalStorage. Não há conexão com banco de dados
            ou servidor externo. As informações são exclusivas deste navegador e podem ser
            restauradas para os dados originais de demonstração a qualquer momento.
          </p>
          <button className="btn btn-ghost" onClick={handleRestore}>
            <RefreshCw size={16} /> Restaurar dados demonstrativos
          </button>
        </div>

        <div className="card" style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          <p><strong>NEXO CRM</strong> · v1.0.0</p>
          <p style={{ marginTop: 6 }}>
            Desenvolvido por{' '}
            <a href="https://krythostechnologies.vercel.app/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary)' }}>
              KRYTHOS Technologies
            </a>
          </p>
          <p style={{ marginTop: 8 }}>
            Projeto demonstrativo — não representa um produto comercial lançado.
          </p>
        </div>
      </div>
    </>
  );
}
