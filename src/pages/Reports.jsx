import { useMemo } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
} from 'recharts';
import { STAGES } from '../data/initialData';

function formatCurrency(v) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(v || 0);
}

const COLORS = ['#3978E8', '#7C5CFC', '#F5A524', '#F31260', '#24B47E', '#889096'];

export default function Reports({ store }) {
  const { deals } = store;

  const stats = useMemo(() => {
    const total = deals.length;
    const closed = deals.filter((d) => d.stage === 'fechado');
    const lost = deals.filter((d) => d.stage === 'perdido');
    const open = deals.filter((d) => !['fechado', 'perdido'].includes(d.stage));
    const closedValue = closed.reduce((s, d) => s + (Number(d.value) || 0), 0);
    const openValue = open.reduce((s, d) => s + (Number(d.value) || 0), 0);
    const conversion = total > 0 ? ((closed.length / total) * 100).toFixed(1) : 0;
    return { total, closed: closed.length, lost: lost.length, open: open.length, closedValue, openValue, conversion };
  }, [deals]);

  const stageData = useMemo(() => {
    return STAGES.map((s) => ({
      name: s.label,
      value: deals.filter((d) => d.stage === s.id).length,
      total: deals.filter((d) => d.stage === s.id).reduce((sum, d) => sum + (Number(d.value) || 0), 0),
      color: s.color,
    }));
  }, [deals]);

  const valueByStage = stageData.filter((d) => d.value > 0);

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Relatórios</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: 4 }}>
            Análise comercial com base nos dados do sistema
          </p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="label">Total de oportunidades</div>
          <div className="value">{stats.total}</div>
        </div>
        <div className="stat-card">
          <div className="label">Taxa de conversão</div>
          <div className="value">{stats.conversion}%</div>
        </div>
        <div className="stat-card">
          <div className="label">Vendas concluídas</div>
          <div className="value">{stats.closed}</div>
          <div className="delta up">{formatCurrency(stats.closedValue)}</div>
        </div>
        <div className="stat-card">
          <div className="label">Oportunidades perdidas</div>
          <div className="value">{stats.lost}</div>
        </div>
      </div>

      <div className="charts-row">
        <div className="chart-card">
          <h3>Quantidade por etapa do funil</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={stageData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="name" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} interval={0} angle={-20} textAnchor="end" height={60} />
              <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 12 }} allowDecimals={false} />
              <Tooltip contentStyle={{ background: 'var(--panel)', border: '1px solid var(--border)', borderRadius: 8 }} />
              <Bar dataKey="value" name="Qtd" radius={[4, 4, 0, 0]}>
                {stageData.map((entry, i) => (
                  <Cell key={i} fill={entry.color || COLORS[i % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="chart-card">
          <h3>Valor por etapa</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={valueByStage} dataKey="total" nameKey="name" cx="50%" cy="50%" outerRadius={90} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                {valueByStage.map((entry, i) => (
                  <Cell key={i} fill={entry.color || COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(v) => formatCurrency(v)} contentStyle={{ background: 'var(--panel)', border: '1px solid var(--border)', borderRadius: 8 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <h3 style={{ fontSize: '0.95rem', marginBottom: '1rem' }}>Resumo por etapa</h3>
        <div className="table-wrap" style={{ border: 'none' }}>
          <table>
            <thead>
              <tr>
                <th>Etapa</th>
                <th>Quantidade</th>
                <th>Valor total</th>
              </tr>
            </thead>
            <tbody>
              {stageData.map((s) => (
                <tr key={s.name}>
                  <td>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ width: 8, height: 8, borderRadius: '50%', background: s.color }} />
                      {s.name}
                    </span>
                  </td>
                  <td>{s.value}</td>
                  <td>{formatCurrency(s.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
