import { useEffect, useMemo, useState } from 'react';
import dayjs from 'dayjs';
import { Link } from 'react-router-dom';
import { request } from '../api/client';
import { useAuth } from '../context/AuthContext';

const initialForm = {
  description: '',
  ticket_number: '',
  helped_analyst: '',
  time_type: 'duration',
  duration_hours: 0,
  duration_minutes: 30,
  period_start: '',
  period_end: '',
  ticket_title: '',
  client_name: '',
};

export default function DashboardPage() {
  const { token, user, logout } = useAuth();
  const [date, setDate] = useState(dayjs().format('YYYY-MM-DD'));
  const [data, setData] = useState({ tasks: [], totalHoursFormatted: '0h 0m' });
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [ticketLoading, setTicketLoading] = useState(false);
  const [ticketError, setTicketError] = useState('');
  const [saving, setSaving] = useState(false);

  const loadTasks = async () => {
    const result = await request(`/tasks?date=${date}`, { token });
    setData(result);
  };

  useEffect(() => {
    loadTasks();
  }, [date]);

  const lookupTicket = async (ticketNumber) => {
    if (!ticketNumber) return;
    try {
      setTicketLoading(true);
      setTicketError('');
      const result = await request(`/tickets/${ticketNumber}`, { token });
      setForm((prev) => ({ ...prev, ticket_title: result.ticketTitle, client_name: result.clientName }));
    } catch (err) {
      setTicketError(err.message);
      setForm((prev) => ({ ...prev, ticket_title: '', client_name: '' }));
    } finally {
      setTicketLoading(false);
    }
  };

  const canSubmit = useMemo(() => {
    if (!form.description || !form.ticket_number) return false;
    if (form.time_type === 'duration') return Number(form.duration_hours) > 0 || Number(form.duration_minutes) > 0;
    return form.period_start && form.period_end && new Date(form.period_end) >= new Date(form.period_start);
  }, [form]);

  const onSave = async (e) => {
    e.preventDefault();
    if (!canSubmit) return;
    try {
      setSaving(true);
      await request('/tasks', { method: 'POST', token, body: form });
      setForm(initialForm);
      setShowForm(false);
      await loadTasks();
    } catch (err) {
      setTicketError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="page">
      <header className="topbar">
        <div>
          <h1>Apontamento de Horas - Suporte</h1>
          <small>Usuário: {user.login}</small>
        </div>
        <div className="actions">
          {user.role === 'admin' && <Link to="/admin">Área Administrativa</Link>}
          <button onClick={logout}>Logout</button>
        </div>
      </header>

      <section className="card">
        <div className="row between">
          <h2>Dashboard</h2>
          <button onClick={() => setShowForm((v) => !v)}>CADASTRAR TAREFA</button>
        </div>
        <div className="row">
          <label>Data</label>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          <strong>Total no dia: {data.totalHoursFormatted}</strong>
        </div>

        {showForm && (
          <form className="inline-form" onSubmit={onSave}>
            <h3>Novo apontamento</h3>
            <label>Descrição da tarefa *</label>
            <input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />

            <label>Chamado responsável *</label>
            <input
              value={form.ticket_number}
              onChange={(e) => setForm({ ...form, ticket_number: e.target.value })}
              onBlur={() => lookupTicket(form.ticket_number)}
            />
            {ticketLoading && <small>Consultando chamado...</small>}
            {ticketError && <small className="error">{ticketError}</small>}
            {form.ticket_title && (
              <div className="ticket-box">
                <p><strong>Cliente:</strong> {form.client_name}</p>
                <p><strong>Título:</strong> {form.ticket_title}</p>
              </div>
            )}

            <label>Analista ajudado</label>
            <input value={form.helped_analyst} onChange={(e) => setForm({ ...form, helped_analyst: e.target.value })} />

            <label>Tipo de apontamento *</label>
            <select value={form.time_type} onChange={(e) => setForm({ ...form, time_type: e.target.value })}>
              <option value="duration">Duração</option>
              <option value="period">Período</option>
            </select>

            {form.time_type === 'duration' ? (
              <div className="grid2">
                <div>
                  <label>Horas</label>
                  <input type="number" min="0" value={form.duration_hours} onChange={(e) => setForm({ ...form, duration_hours: Number(e.target.value) })} />
                </div>
                <div>
                  <label>Minutos</label>
                  <input type="number" min="0" max="59" value={form.duration_minutes} onChange={(e) => setForm({ ...form, duration_minutes: Number(e.target.value) })} />
                </div>
              </div>
            ) : (
              <div className="grid2">
                <div>
                  <label>Data/Hora inicial</label>
                  <input type="datetime-local" value={form.period_start} onChange={(e) => setForm({ ...form, period_start: e.target.value })} />
                </div>
                <div>
                  <label>Data/Hora final</label>
                  <input type="datetime-local" value={form.period_end} onChange={(e) => setForm({ ...form, period_end: e.target.value })} />
                </div>
              </div>
            )}

            <button disabled={!canSubmit || saving}>{saving ? 'Salvando...' : 'Salvar tarefa'}</button>
          </form>
        )}
      </section>

      <section className="card">
        <h3>Tarefas do dia</h3>
        <table>
          <thead>
            <tr>
              <th>Descrição</th>
              <th>Chamado</th>
              <th>Cliente</th>
              <th>Tipo</th>
              <th>Tempo</th>
              {user.role === 'admin' && <th>Usuário</th>}
            </tr>
          </thead>
          <tbody>
            {data.tasks.map((task) => (
              <tr key={task.id}>
                <td>{task.description}</td>
                <td>{task.ticket_number} - {task.ticket_title}</td>
                <td>{task.client_name}</td>
                <td>{task.time_type === 'duration' ? 'Duração' : 'Período'}</td>
                <td>
                  {task.time_type === 'duration'
                    ? `${task.duration_hours || 0}h ${task.duration_minutes || 0}m`
                    : `${dayjs(task.period_start).format('DD/MM HH:mm')} - ${dayjs(task.period_end).format('DD/MM HH:mm')}`}
                </td>
                {user.role === 'admin' && <td>{task.user_login}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
