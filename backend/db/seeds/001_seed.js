const bcrypt = require('bcryptjs');

exports.seed = async function (knex) {
  await knex('tasks').del();
  await knex('users').del();

  const adminPassword = await bcrypt.hash('Admin@123', 10);
  const userPassword = await bcrypt.hash('User@123', 10);

  const [adminId] = await knex('users').insert({ login: 'admin', password_hash: adminPassword, role: 'admin' });
  const [userId] = await knex('users').insert({ login: 'suporte', password_hash: userPassword, role: 'user' });

  await knex('tasks').insert([
    {
      user_id: adminId,
      description: 'Acompanhamento de incidente crítico',
      ticket_number: '1001',
      ticket_title: 'Erro na rotina fiscal',
      client_name: 'Cliente XPTO',
      helped_analyst: 'Carlos',
      time_type: 'duration',
      duration_hours: 1,
      duration_minutes: 30,
    },
    {
      user_id: userId,
      description: 'Treinamento interno sobre novos fluxos',
      ticket_number: '1002',
      ticket_title: 'Capacitação técnica',
      client_name: 'Interno',
      helped_analyst: null,
      time_type: 'period',
      period_start: '2026-04-22 09:00:00',
      period_end: '2026-04-22 11:00:00',
    },
  ]);
};
