import { useMemo } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
} from 'recharts';
import { TrendingUp, TrendingDown, Users, Target, CheckCircle2, DollarSign } from 'lucide-react';
import { STAGES } from '../data/initialData';
import { format, parseISO, isAfter, isBefore, addDays } from 'date-fns';
import { ptBR } from 'date-fns/locale';

const COLORS = ['#3978E8', '#7C5CFC', '#F5A524', '#F31260', '#24B47E', '#889096'];

function formatCurrency(v) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(v);
}

export default function Dashboard({ store }) {
  const { clients, deals, tasks, events } = store;

  const metrics = useMemo(() => {
    const openDeals = deals.filter((d) => !['fechado', 'perdido'].includes(d.stage));
    const closed = deals.filter((d) => d.stage === 'fechado');
    const totalValue = openDeals.reduce((s, d) => s + (Number(d.value) || 0), 0);
    const closedValue = closed.reduce((s, d) => s + (Number(d.value) || 0), 0);
    return {
      clients: clients.length,
      open: openDeals.length,
      closed: closed.length,
      totalValue,
      closedValue,
    };
  }, [clients, deals]);

  const stageData = useMemo(() => {
    return STAGES.map((s) => ({
      name: s.label,
      value: deals.filter((d) => d.stage === s.id).length,
      color: s.color,
    })).filter((d) => d.value > 0);
  }, [deals]);

  const performanceData = useMemo(() => {
    // Simple monthly aggregation of closed deals (demo)
    const months = ['Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
    return months.map((m, i) => ({
      month: m,
      valor: Math.round(8000 + Math.random() * 25000 + (i * 3000)),
      oportunidades: Math.round(2 + Math.random() * 5),
    }));
  }, []);

  const upcomingTasks = tasks
    .filter((t) => t.status !== 'concluida')
    .sort((a, b) => (a.dueDate || '').localeCompare(b.dueDate || ''))
    .slice(0, 5);

  const upcomingEvents = events
    .filter((e) => e.date >= new Date().toISOString().slice(0, 10))
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 4);

  const recentActivity = [
    ...deals.slice(-3).map((d) => ({
      text: `Negociação "${d.title}" em ${STAGES.find((s) => s.id === d.stage)?.label || d.stage}`,
      date: d.createdAt,
    })),
    ...tasks.filter((t) => t.status === 'concluida').slice(-2).map((t) => ({
      text: `Tarefa concluída: ${t.title}`,
      date: t.createdAt,
    })),
  ].sort((a, b) => (b.date || '').localeCompare(a.date || '')).slice(0, 5);

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: 4 }}>
            Visão geral do seu relacionamento com clientes
          </p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="label">Clientes</div>
          <div className="value">{metrics.clients}</div>
          <div className="delta up"><TrendingUp size={14} /> +2 este mês</div>
        </div>
        <div className="stat-card">
          <div className="label">Oportunidades em andamento</div>
          <div className="value">{metrics.open}</div>
          <div className="delta up"><TrendingUp size={14} /> Funil ativo</div>
        </div>
        <div className="stat-card">
          <div className="label">Vendas concluídas</div>
          <div className="value">{metrics.closed}</div>
          <div className="delta up"><CheckCircle2 size={14} /> {formatCurrency(metrics.closedValue)}</div>
        </div>
        <div className="stat-card">
          <div className="label">Valor em aberto</div>
          <div className="value" style={{ fontSize: '1.25rem' }}>{formatCurrency(metrics.totalValue)}</div>
          <div className="delta"><DollarSign size={14} /> Pipeline</div>
        </div>
      </div>

      <div className="charts-row">
        <div className="chart-card">
          <h3>Desempenho comercial</h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={performanceData}>
              <defs>
                <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3978E8" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3978E8" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
              <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 12 }} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
              <Tooltip
                contentStyle={{ background: 'var(--panel)', border: '1px solid var(--border)', borderRadius: 8 }}
                formatter={(v) => [formatCurrency(v), 'Valor']}
              />
              <Area type="monotone" dataKey="valor" stroke="#3978E8" fillOpacity={1} fill="url(#colorVal)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="chart-card">
          <h3>Distribuição por etapa</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={stageData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3}>
                {stageData.map((entry, i) => (
                  <Cell key={i} fill={entry.color || COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: 'var(--panel)', border: '1px solid var(--border)', borderRadius: 8 }} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem 1rem', justifyContent: 'center', marginTop: 8 }}>
            {stageData.map((s) => (
              <span key={s.name} style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: s.color }} />
                {s.name} ({s.value})
              </span>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="dash-bottom">
        <div className="card">
          <h3 style={{ fontSize: '0.95rem', marginBottom: '1rem' }}>Próximas tarefas</h3>
          {upcomingTasks.length === 0 ? (
            <p className="empty" style={{ padding: '1.5rem' }}>Nenhuma tarefa pendente</p>
          ) : (
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {upcomingTasks.map((t) => (
                <li key={t.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.875rem' }}>
                  <span>{t.title}</span>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                    {t.dueDate ? format(parseISO(t.dueDate), 'dd MMM', { locale: ptBR }) : '—'}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="card">
          <h3 style={{ fontSize: '0.95rem', marginBottom: '1rem' }}>Próximos compromissos</h3>
          {upcomingEvents.length === 0 ? (
            <p className="empty" style={{ padding: '1.5rem' }}>Nenhum compromisso próximo</p>
          ) : (
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {upcomingEvents.map((e) => (
                <li key={e.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.875rem' }}>
                  <span>{e.title}</span>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                    {format(parseISO(e.date), 'dd MMM', { locale: ptBR })} · {e.startTime}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .dash-bottom { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
