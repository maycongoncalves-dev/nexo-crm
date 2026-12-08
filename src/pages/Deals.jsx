import { useState, useMemo } from 'react';
import {
  DndContext,
  DragOverlay,
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors,
  useDroppable,
} from '@dnd-kit/core';
import { SortableContext, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Plus, Pencil, Trash2, X, GripVertical } from 'lucide-react';
import { STAGES } from '../data/initialData';

function formatCurrency(v) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(v || 0);
}

function DealCard({ deal, clientName, onEdit, onDelete, isOverlay }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: deal.id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
  };
  return (
    <div ref={setNodeRef} style={style} className="deal-card" {...attributes}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 6 }}>
        <h4 style={{ flex: 1 }}>{deal.title}</h4>
        {!isOverlay && (
          <div style={{ display: 'flex', gap: 2 }}>
            <button className="btn-icon" style={{ width: 28, height: 28 }} onClick={() => onEdit(deal)} title="Editar">
              <Pencil size={13} />
            </button>
            <button className="btn-icon" style={{ width: 28, height: 28 }} onClick={() => onDelete(deal.id)} title="Excluir">
              <Trash2 size={13} />
            </button>
            <button className="btn-icon" style={{ width: 28, height: 28, cursor: 'grab' }} {...listeners} title="Arrastar">
              <GripVertical size={13} />
            </button>
          </div>
        )}
      </div>
      <div className="meta">
        <span>{clientName || 'Sem cliente'}</span>
        <span style={{ fontWeight: 550, color: 'var(--text)' }}>{formatCurrency(deal.value)}</span>
      </div>
      <div className="meta" style={{ marginTop: 4 }}>
        <span>{deal.owner}</span>
        {deal.expectedClose && <span>Prev: {deal.expectedClose}</span>}
      </div>
    </div>
  );
}

function Column({ stage, deals, clients, onEdit, onDelete }) {
  const { setNodeRef } = useDroppable({ id: stage.id });
  const ids = deals.map((d) => d.id);
  return (
    <div className="kanban-col">
      <div className="kanban-col-header">
        <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: stage.color }} />
          {stage.label}
        </span>
        <span className="badge badge-muted">{deals.length}</span>
      </div>
      <div className="kanban-col-body" ref={setNodeRef}>
        <SortableContext items={ids} strategy={verticalListSortingStrategy}>
          {deals.map((d) => (
            <DealCard
              key={d.id}
              deal={d}
              clientName={clients.find((c) => c.id === d.clientId)?.name}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </SortableContext>
      </div>
    </div>
  );
}

const emptyForm = {
  title: '',
  clientId: '',
  value: '',
  stage: 'novo',
  owner: 'Você',
  expectedClose: '',
  notes: '',
};

export default function Deals({ store, toast }) {
  const { deals, clients, addDeal, updateDeal, deleteDeal, moveDeal } = store;
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [confirmId, setConfirmId] = useState(null);
  const [activeId, setActiveId] = useState(null);

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));

  const byStage = useMemo(() => {
    const map = {};
    STAGES.forEach((s) => { map[s.id] = []; });
    deals.forEach((d) => {
      if (map[d.stage]) map[d.stage].push(d);
      else map.novo.push(d);
    });
    return map;
  }, [deals]);

  const openNew = () => {
    setForm({ ...emptyForm, clientId: clients[0]?.id || '' });
    setModal('new');
  };
  const openEdit = (d) => {
    setForm({ ...d, value: d.value ?? '' });
    setModal(d);
  };
  const close = () => { setModal(null); setForm(emptyForm); };

  const save = (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      toast('Título é obrigatório', 'error');
      return;
    }
    const payload = { ...form, value: Number(form.value) || 0 };
    if (modal === 'new') {
      addDeal(payload);
      toast('Oportunidade criada');
    } else {
      updateDeal(modal.id, payload);
      toast('Oportunidade atualizada');
    }
    close();
  };

  const remove = (id) => {
    deleteDeal(id);
    setConfirmId(null);
    toast('Oportunidade removida');
  };

  const onDragStart = (e) => setActiveId(e.active.id);
  const onDragEnd = (e) => {
    setActiveId(null);
    const { active, over } = e;
    if (!over) return;
    const dealId = active.id;
    let newStage = over.id;
    // If dropped over another card, find its stage
    const overDeal = deals.find((d) => d.id === over.id);
    if (overDeal) newStage = overDeal.stage;
    const deal = deals.find((d) => d.id === dealId);
    if (deal && deal.stage !== newStage && STAGES.some((s) => s.id === newStage)) {
      moveDeal(dealId, newStage);
      toast('Etapa atualizada');
    }
  };

  const activeDeal = activeId ? deals.find((d) => d.id === activeId) : null;

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Negociações</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: 4 }}>
            Funil comercial · {deals.length} oportunidades
          </p>
        </div>
        <button className="btn btn-primary" onClick={openNew}>
          <Plus size={16} /> Nova oportunidade
        </button>
      </div>

      <DndContext sensors={sensors} collisionDetection={closestCorners} onDragStart={onDragStart} onDragEnd={onDragEnd}>
        <div className="kanban">
          {STAGES.map((stage) => (
            <Column
              key={stage.id}
              stage={stage}
              deals={byStage[stage.id] || []}
              clients={clients}
              onEdit={openEdit}
              onDelete={setConfirmId}
            />
          ))}
        </div>
        <DragOverlay>
          {activeDeal ? (
            <DealCard
              deal={activeDeal}
              clientName={clients.find((c) => c.id === activeDeal.clientId)?.name}
              isOverlay
            />
          ) : null}
        </DragOverlay>
      </DndContext>

      {modal && (
        <div className="modal-backdrop" onClick={close}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{modal === 'new' ? 'Nova oportunidade' : 'Editar oportunidade'}</h2>
              <button className="btn-icon" onClick={close}><X size={18} /></button>
            </div>
            <form onSubmit={save}>
              <div className="modal-body">
                <div className="form-group">
                  <label>Título *</label>
                  <input className="form-control" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Cliente</label>
                    <select className="form-control" value={form.clientId} onChange={(e) => setForm({ ...form, clientId: e.target.value })}>
                      <option value="">— Selecionar —</option>
                      {clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Valor estimado (R$)</label>
                    <input type="number" className="form-control" value={form.value} onChange={(e) => setForm({ ...form, value: e.target.value })} />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Etapa</label>
                    <select className="form-control" value={form.stage} onChange={(e) => setForm({ ...form, stage: e.target.value })}>
                      {STAGES.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Previsão de fechamento</label>
                    <input type="date" className="form-control" value={form.expectedClose || ''} onChange={(e) => setForm({ ...form, expectedClose: e.target.value })} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Responsável</label>
                  <input className="form-control" value={form.owner} onChange={(e) => setForm({ ...form, owner: e.target.value })} />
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
            <div className="modal-body"><p>Excluir esta oportunidade?</p></div>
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
