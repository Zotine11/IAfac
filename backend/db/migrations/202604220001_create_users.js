exports.up = async function (knex) {
  await knex.schema.createTable('users', (table) => {
    table.increments('id').primary();
    table.string('login').notNullable().unique();
    table.string('password_hash').notNullable();
    table.enu('role', ['admin', 'user']).notNullable().defaultTo('user');
    table.timestamp('created_at').defaultTo(knex.fn.now());
  });
};

exports.down = async function (knex) {
  await knex.schema.dropTableIfExists('users');
};
