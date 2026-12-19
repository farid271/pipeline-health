export async function up(knex) {
  await knex.schema.createTable('jobs', (table) => {
    table.bigInteger('id').primary();

    table.bigInteger('run_id').notNullable();
    table.integer('run_attempt').notNullable();

    table.text('name').notNullable();      
    table.text('status').notNullable();    
    table.text('conclusion');              
    table.text('runner_name');             

    table.timestamp('started_at', { useTz: true });
    table.timestamp('completed_at', { useTz: true });
    table
      .timestamp('ingested_at', { useTz: true })
      .notNullable()
      .defaultTo(knex.fn.now());

    table
      .foreign(['run_id', 'run_attempt'])
      .references(['id', 'run_attempt'])
      .inTable('workflow_runs')
      .onDelete('CASCADE');

    table.index(['run_id', 'run_attempt'], 'jobs_run_idx');

    table.index(['name'], 'jobs_name_idx');
  });
}

export async function down(knex) {
  await knex.schema.dropTable('jobs');
}
