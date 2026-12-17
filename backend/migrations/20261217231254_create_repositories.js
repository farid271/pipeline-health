export async function up(knex) {
  await knex.schema.createTable('repositories', (table) => {
    table.bigInteger('id').primary();
    table.text('owner').notNullable();
    table.text('name').notNullable();
    table
      .timestamp('created_at', { useTz: true })
      .notNullable()
      .defaultTo(knex.fn.now());
    table.unique(['owner', 'name']);
  });
}

export async function down(knex) {
  await knex.schema.dropTable('repositories');
}
