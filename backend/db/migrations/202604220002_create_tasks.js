exports.up = async function (knex) {
  await knex.schema.createTable('tasks', (table) => {
    table.increments('id').primary();
    table.integer('user_id').unsigned().notNullable().references('id').inTable('users').onDelete('CASCADE');
    table.text('description').notNullable();
    table.string('ticket_number').notNullable();
    table.string('ticket_title').notNullable();
    table.string('client_name').notNullable();
    table.string('helped_analyst');
    table.enu('time_type', ['duration', 'period']).notNullable();
    table.integer('duration_hours');
    table.integer('duration_minutes');
    table.datetime('period_start');
    table.datetime('period_end');
    table.timestamp('created_at').defaultTo(knex.fn.now());
  });
};

exports.down = async function (knex) {
  await knex.schema.dropTableIfExists('tasks');
};
