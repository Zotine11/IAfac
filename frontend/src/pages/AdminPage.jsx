import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { request } from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function AdminPage() {
  const { token } = useAuth();
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ login: '', password: '', role: 'user' });
  const [message, setMessage] = useState('');

  const loadUsers = async () => {
    const data = await request('/users', { token });
    setUsers(data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const onCreate = async (e) => {
    e.preventDefault();
    try {
      await request('/users', { method: 'POST', token, body: form });
      setForm({ login: '', password: '', role: 'user' });
      setMessage('Usuário criado com sucesso.');
      loadUsers();
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <div className="page">
      <header className="topbar">
        <h1>Área Administrativa</h1>
        <Link to="/">Voltar</Link>
      </header>

      <section className="card">
        <h2>Novo usuário</h2>
        <form className="inline-form" onSubmit={onCreate}>
          <label>Login</label>
          <input value={form.login} onChange={(e) => setForm({ ...form, login: e.target.value })} required />
          <label>Senha inicial</label>
          <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
          <label>Perfil</label>
          <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
            <option value="user">Comum</option>
            <option value="admin">Admin</option>
          </select>
          <button>Criar usuário</button>
          {message && <small>{message}</small>}
        </form>
      </section>

      <section className="card">
        <h2>Usuários</h2>
        <ul>
          {users.map((u) => (
            <li key={u.id}>{u.login} ({u.role})</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
