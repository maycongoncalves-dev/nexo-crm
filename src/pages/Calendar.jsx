import { useState, useMemo } from 'react';
import { Plus, ChevronLeft, ChevronRight, X, Pencil, Trash2 } from 'lucide-react';
import {
  format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, addDays, addMonths, subMonths,
  isSameMonth, isSameDay, parseISO,
} from 'date-fns';
import { ptBR } from 'date-fns/locale';

const emptyForm = { title: '', clientId: '', date: '', startTime: '09:00', endTime: '10:00', notes: '' };

export default function CalendarPage({ store, toast }) {
  const { events, clients, addEvent, updateEvent, deleteEvent } = store;
  const [current, setCurrent] = useState(new Date());
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [confirmId, setConfirmId] = useState(null);

  const days = useMemo(() => {
    const start = startOfWeek(startOfMonth(current), { weekStartsOn: 0 });
    const end = endOfWeek(endOfMonth(current), { weekStartsOn: 0 });
    const arr = [];
    let day = start;
    while (day <= end) {
      arr.push(day);
      day = addDays(day, 1);
    }
    return arr;
  }, [current]);

  const eventsByDate = useMemo(() => {
    const map = {};
    events.forEach((e) => {
      if (!map[e.date]) map[e.date] = [];
      map[e.date].push(e);
    });
    return map;
  }, [events]);

  const openNew = (dateStr) => {
    setForm({ ...emptyForm, date: dateStr || format(new Date(), 'yyyy-MM-dd') });
    setModal('new');
  };
  const openEdit = (ev) => {
    setForm({ ...ev });
    setModal(ev);
  };
  const close = () => { setModal(null); setForm(emptyForm); };

  const save = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.date) {
      toast('Título e data são obrigatórios', 'error');
      return;
    }
    if (modal === 'new') { addEvent(form); toast('Compromisso criado'); }
    else { updateEvent(modal.id, form); toast('Compromisso atualizado'); }
    close();
  };

  const remove = (id) => { deleteEvent(id); setConfirmId(null); toast('Compromisso removido'); };

  const weekDays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Agenda</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: 4 }}>
            {format(current, 'MMMM yyyy', { locale: ptBR })}
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <button className="btn btn-ghost btn-sm" onClick={() => setCurrent(subMonths(current, 1))}><ChevronLeft size={16} /></button>
          <button className="btn btn-ghost btn-sm" onClick={() => setCurrent(new Date())}>Hoje</button>
          <button className="btn btn-ghost btn-sm" onClick={() => setCurrent(addMonths(current, 1))}><ChevronRight size={16} /></button>
          <button className="btn btn-primary" onClick={() => openNew()}><Plus size={16} /> Novo</button>
        </div>
      </div>

      <div className="calendar-grid">
        {weekDays.map((d) => (
          <div key={d} className="cal-day-header">{d}</div>
        ))}
        {days.map((day) => {
          const key = format(day, 'yyyy-MM-dd');
          const dayEvents = eventsByDate[key] || [];
          return (
            <div
              key={key}
              className={`cal-day ${!isSameMonth(day, current) ? 'other' : ''} ${isSameDay(day, new Date()) ? 'today' : ''}`}
              onClick={() => openNew(key)}
            >
              <div className="cal-day-num">{format(day, 'd')}</div>
              {dayEvents.slice(0, 3).map((ev) => (
                <div
                  key={ev.id}
                  className="cal-event"
                  onClick={(e) => { e.stopPropagation(); openEdit(ev); }}
                  title={ev.title}
                >
                  {ev.startTime} {ev.title}
                </div>
              ))}
              {dayEvents.length > 3 && (
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>+{dayEvents.length - 3} mais</div>
              )}
            </div>
          );
        })}
      </div>

      <div className="card" style={{ marginTop: '1.25rem' }}>
        <h3 style={{ fontSize: '0.95rem', marginBottom: '0.85rem' }}>Próximos compromissos</h3>
        {events
          .filter((e) => e.date >= format(new Date(), 'yyyy-MM-dd'))
          .sort((a, b) => a.date.localeCompare(b.date) || a.startTime.localeCompare(b.startTime))
          .slice(0, 6)
          .map((ev) => (
            <div key={ev.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.5rem 0', borderBottom: '1px solid var(--border)', fontSize: '0.875rem' }}>
              <div>
                <strong>{ev.title}</strong>
                <span style={{ color: 'var(--text-muted)', marginLeft: 8 }}>
                  {format(parseISO(ev.date), 'dd MMM', { locale: ptBR })} · {ev.startTime}–{ev.endTime}
                </span>
              </div>
              <div style={{ display: 'flex', gap: 4 }}>
                <button className="btn-icon" onClick={() => openEdit(ev)}><Pencil size={14} /></button>
                <button className="btn-icon" onClick={() => setConfirmId(ev.id)}><Trash2 size={14} /></button>
              </div>
            </div>
          ))}
      </div>

      {modal && (
        <div className="modal-backdrop" onClick={close}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{modal === 'new' ? 'Novo compromisso' : 'Editar compromisso'}</h2>
              <button className="btn-icon" onClick={close}><X size={18} /></button>
            </div>
            <form onSubmit={save}>
              <div className="modal-body">
                <div className="form-group">
                  <label>Título *</label>
                  <input className="form-control" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
                </div>
                <div className="form-group">
                  <label>Cliente</label>
                  <select className="form-control" value={form.clientId} onChange={(e) => setForm({ ...form, clientId: e.target.value })}>
                    <option value="">— Nenhum —</option>
                    {clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Data *</label>
                    <input type="date" className="form-control" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} required />
                  </div>
                  <div className="form-group">
                    <label>Início</label>
                    <input type="time" className="form-control" value={form.startTime} onChange={(e) => setForm({ ...form, startTime: e.target.value })} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Término</label>
                  <input type="time" className="form-control" value={form.endTime} onChange={(e) => setForm({ ...form, endTime: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Observações</label>
                  <textarea className="form-control" value={form.notes || ''} onChange={(e) => setForm({ ...form, notes: e.target.value })} />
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
            <div className="modal-body"><p>Excluir este compromisso?</p></div>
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
