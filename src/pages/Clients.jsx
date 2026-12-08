import { useState, useMemo } from 'react';
import { Search, Plus, Pencil, Trash2, X } from 'lucide-react';
import { CLIENT_STATUSES, CATEGORIES } from '../data/initialData';

const emptyForm = { name: '', email: '', phone: '', company: '', category: 'Tecnologia', status: 'lead', notes: '' };

export default function Clients({ store, toast }) {
  const { clients, addClient, updateClient, deleteClient } = store;
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('todos');
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [confirmId, setConfirmId] = useState(null);

  const filtered = useMemo(() => {
    return clients.filter((c) => {
      const q = search.toLowerCase();
      const matchQ =
        !q ||
        c.name.toLowerCase().includes(q) ||
        (c.email || '').toLowerCase().includes(q) ||
        (c.phone || '').includes(q) ||
        (c.company || '').toLowerCase().includes(q);
      const matchS = statusFilter === 'todos' || c.status === statusFilter;
      return matchQ && matchS;
    });
  }, [clients, search, statusFilter]);

  const openNew = () => { setForm(emptyForm); setModal('new'); };
  const openEdit = (c) => { setForm({ ...c }); setModal(c); };
  const close = () => { setModal(null); setForm(emptyForm); };

  const save = (e) => {
    e.preventDefault();
    if (!form.name.trim()) { toast('Nome é obrigatório', 'error'); return; }
    if (modal === 'new') { addClient(form); toast('Cliente cadastrado com sucesso'); }
    else { updateClient(modal.id, form); toast('Cliente atualizado'); }
    close();
  };

  const remove = (id) => { deleteClient(id); setConfirmId(null); toast('Cliente removido'); };

  const statusBadge = (s) => {
    const map = { ativo: 'success', inativo: 'muted', lead: 'primary' };
    return <span className={`badge badge-${map[s] || 'muted'}`}>{CLIENT_STATUSES.find((x) => x.id === s)?.label || s}</span>;
  };

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Clientes</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: 4 }}>{clients.length} registros</p>
        </div>
        <button className="btn btn-primary" onClick={openNew}>
          <Plus size={16} /> Novo cliente
        </button>
      </div>

      <div className="filters">
        <div className="search-wrap">
          <Search size={16} />
          <input
            className="form-control search-input"
            placeholder="Buscar nome, e-mail ou telefone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select className="form-control" style={{ width: 'auto' }} value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="todos">Todos os status</option>
          {CLIENT_STATUSES.map((s) => (
            <option key={s.id} value={s.id}>{s.label}</option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="card empty"><p>Nenhum cliente encontrado</p></div>
      ) : (
        <>
          {/* Desktop table */}
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Nome</th>
                  <th>Empresa</th>
                  <th>E-mail</th>
                  <th>Telefone</th>
                  <th>Status</th>
                  <th style={{ width: 100 }}>Ações</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((c) => (
                  <tr key={c.id}>
                    <td style={{ fontWeight: 500 }}>{c.name}</td>
                    <td>{c.company || '—'}</td>
                    <td>{c.email || '—'}</td>
                    <td>{c.phone || '—'}</td>
                    <td>{statusBadge(c.status)}</td>
                    <td>
                      <div style={{ display: 'flex', gap: 4 }}>
                        <button className="btn-icon" onClick={() => openEdit(c)} title="Editar"><Pencil size={15} /></button>
                        <button className="btn-icon" onClick={() => setConfirmId(c.id)} title="Excluir"><Trash2 size={15} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <div className="mobile-cards">
            {filtered.map((c) => (
              <div key={c.id} className="m-card">
                <div className="m-card-title">
                  <span>{c.name}</span>
                  {statusBadge(c.status)}
                </div>
                <div className="m-card-meta">
                  {c.company && <span>{c.company}</span>}
                  {c.email && <span>{c.email}</span>}
                  {c.phone && <span>{c.phone}</span>}
                </div>
                <div className="m-card-actions">
                  <button className="btn btn-ghost btn-sm" onClick={() => openEdit(c)}><Pencil size={14} /> Editar</button>
                  <button className="btn btn-ghost btn-sm" onClick={() => setConfirmId(c.id)}><Trash2 size={14} /> Excluir</button>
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
              <h2>{modal === 'new' ? 'Novo cliente' : 'Editar cliente'}</h2>
              <button className="btn-icon" onClick={close}><X size={18} /></button>
            </div>
            <form onSubmit={save}>
              <div className="modal-body">
                <div className="form-group">
                  <label>Nome *</label>
                  <input className="form-control" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>E-mail</label>
                    <input type="email" className="form-control" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label>Telefone</label>
                    <input className="form-control" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Empresa</label>
                  <input className="form-control" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Categoria</label>
                    <select className="form-control" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                      {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Status</label>
                    <select className="form-control" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                      {CLIENT_STATUSES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label>Observações</label>
                  <textarea className="form-control" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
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
            <div className="modal-body">
              <p>Tem certeza que deseja excluir este cliente? Esta ação não pode ser desfeita.</p>
            </div>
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
