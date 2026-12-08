import { useState, useMemo } from 'react';
import { Plus, Pencil, Trash2, X, Check, Search } from 'lucide-react';
import { PRIORITIES } from '../data/initialData';
import { format, parseISO } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const emptyForm = { title: '', description: '', clientId: '', priority: 'media', dueDate: '', status: 'pendente' };

export default function Tasks({ store, toast }) {
  const { tasks, clients, addTask, updateTask, deleteTask, toggleTask } = store;
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('todos');
  const [priorityFilter, setPriorityFilter] = useState('todos');
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [confirmId, setConfirmId] = useState(null);

  const filtered = useMemo(() => {
    return tasks.filter((t) => {
      const q = search.toLowerCase();
      const matchQ = !q || t.title.toLowerCase().includes(q) || (t.description || '').toLowerCase().includes(q);
      const matchS = statusFilter === 'todos' || t.status === statusFilter;
      const matchP = priorityFilter === 'todos' || t.priority === priorityFilter;
      return matchQ && matchS && matchP;
    }).sort((a, b) => (a.dueDate || '9999').localeCompare(b.dueDate || '9999'));
  }, [tasks, search, statusFilter, priorityFilter]);

  const openNew = () => { setForm(emptyForm); setModal('new'); };
  const openEdit = (t) => { setForm({ ...t }); setModal(t); };
  const close = () => { setModal(null); setForm(emptyForm); };

  const save = (e) => {
    e.preventDefault();
    if (!form.title.trim()) { toast('Título é obrigatório', 'error'); return; }
    if (modal === 'new') { addTask(form); toast('Tarefa criada'); }
    else { updateTask(modal.id, form); toast('Tarefa atualizada'); }
    close();
  };

  const remove = (id) => { deleteTask(id); setConfirmId(null); toast('Tarefa removida'); };

  const prioBadge = (p) => {
    const map = { baixa: 'muted', media: 'warning', alta: 'danger' };
    return <span className={`badge badge-${map[p] || 'muted'}`}>{PRIORITIES.find((x) => x.id === p)?.label || p}</span>;
  };

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Tarefas</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: 4 }}>
            {tasks.filter((t) => t.status !== 'concluida').length} pendentes
          </p>
        </div>
        <button className="btn btn-primary" onClick={openNew}><Plus size={16} /> Nova tarefa</button>
      </div>

      <div className="filters">
        <div className="search-wrap">
          <Search size={16} />
          <input className="form-control search-input" placeholder="Buscar tarefas..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <select className="form-control" style={{ width: 'auto' }} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="todos">Todos status</option>
          <option value="pendente">Pendente</option>
          <option value="concluida">Concluída</option>
        </select>
        <select className="form-control" style={{ width: 'auto' }} value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)}>
          <option value="todos">Todas prioridades</option>
          {PRIORITIES.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="card empty"><p>Nenhuma tarefa encontrada</p></div>
      ) : (
        <>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th style={{ width: 40 }}></th>
                  <th>Título</th>
                  <th>Cliente</th>
                  <th>Prioridade</th>
                  <th>Vencimento</th>
                  <th>Status</th>
                  <th style={{ width: 90 }}>Ações</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((t) => (
                  <tr key={t.id} style={{ opacity: t.status === 'concluida' ? 0.6 : 1 }}>
                    <td>
                      <button
                        className="btn-icon"
                        onClick={() => { toggleTask(t.id); toast(t.status === 'concluida' ? 'Tarefa reaberta' : 'Tarefa concluída'); }}
                        title={t.status === 'concluida' ? 'Reabrir' : 'Concluir'}
                      >
                        <Check size={16} style={{ color: t.status === 'concluida' ? 'var(--success)' : 'var(--text-muted)' }} />
                      </button>
                    </td>
                    <td style={{ fontWeight: 500, textDecoration: t.status === 'concluida' ? 'line-through' : 'none' }}>{t.title}</td>
                    <td>{clients.find((c) => c.id === t.clientId)?.name || '—'}</td>
                    <td>{prioBadge(t.priority)}</td>
                    <td>{t.dueDate ? format(parseISO(t.dueDate), 'dd MMM yyyy', { locale: ptBR }) : '—'}</td>
                    <td>
                      <span className={`badge badge-${t.status === 'concluida' ? 'success' : 'warning'}`}>
                        {t.status === 'concluida' ? 'Concluída' : 'Pendente'}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 4 }}>
                        <button className="btn-icon" onClick={() => openEdit(t)}><Pencil size={15} /></button>
                        <button className="btn-icon" onClick={() => setConfirmId(t.id)}><Trash2 size={15} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mobile-cards">
            {filtered.map((t) => (
              <div key={t.id} className="m-card" style={{ opacity: t.status === 'concluida' ? 0.7 : 1 }}>
                <div className="m-card-title">
                  <span style={{ textDecoration: t.status === 'concluida' ? 'line-through' : 'none' }}>{t.title}</span>
                  {prioBadge(t.priority)}
                </div>
                <div className="m-card-meta">
                  <span>{clients.find((c) => c.id === t.clientId)?.name || 'Sem cliente'}</span>
                  {t.dueDate && <span>{format(parseISO(t.dueDate), 'dd MMM yyyy', { locale: ptBR })}</span>}
                  <span className={`badge badge-${t.status === 'concluida' ? 'success' : 'warning'}`}>
                    {t.status === 'concluida' ? 'Concluída' : 'Pendente'}
                  </span>
                </div>
                <div className="m-card-actions">
                  <button
                    className="btn btn-ghost btn-sm"
                    onClick={() => { toggleTask(t.id); toast(t.status === 'concluida' ? 'Tarefa reaberta' : 'Tarefa concluída'); }}
                  >
                    <Check size={14} /> {t.status === 'concluida' ? 'Reabrir' : 'Concluir'}
                  </button>
                  <button className="btn btn-ghost btn-sm" onClick={() => openEdit(t)}><Pencil size={14} /> Editar</button>
                  <button className="btn btn-ghost btn-sm" onClick={() => setConfirmId(t.id)}><Trash2 size={14} /></button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {modal && (
        <div className="modal-backdrop" onClick={close}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{modal === 'new' ? 'Nova tarefa' : 'Editar tarefa'}</h2>
              <button className="btn-icon" onClick={close}><X size={18} /></button>
            </div>
            <form onSubmit={save}>
              <div className="modal-body">
                <div className="form-group">
                  <label>Título *</label>
                  <input className="form-control" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label>Descrição</label>
                  <textarea className="form-control" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Cliente</label>
                    <select className="form-control" value={form.clientId} onChange={(e) => setForm({ ...form, clientId: e.target.value })}>
                      <option value="">— Nenhum —</option>
                      {clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Prioridade</label>
                    <select className="form-control" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
                      {PRIORITIES.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
                    </select>
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Vencimento</label>
                    <input type="date" className="form-control" value={form.dueDate || ''} onChange={(e) => setForm({ ...form, dueDate: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label>Status</label>
                    <select className="form-control" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                      <option value="pendente">Pendente</option>
                      <option value="concluida">Concluída</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-ghost" onClick={close}>Cancelar</button>
                <button type="submit" className="btn btn-primary">Salvar</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {confirmId && (
        <div className="modal-backdrop" onClick={() => setConfirmId(null)}>
          <div className="modal" style={{ maxWidth: 400 }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header"><h2>Confirmar exclusão</h2></div>
            <div className="modal-body"><p>Excluir esta tarefa?</p></div>
            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={() => setConfirmId(null)}>Cancelar</button>
              <button className="btn btn-danger" onClick={() => remove(confirmId)}>Excluir</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
