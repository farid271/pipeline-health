export async function up(knex) {
  await knex.schema.createTable('workflow_runs', (table) => {
    table.bigInteger('id').notNullable();
    table.integer('run_attempt').notNullable();
    table.primary(['id', 'run_attempt']);
    table
        .bigInteger('repository_id')
        .notNullable()
        .references('id')
        .inTable('repositories')
        .onDelete('CASCADE');
    table.text('workflow_name').notNullable();
    table.text('status').notNullable();   
    table.text('conclusion');             
    table.text('head_sha').notNullable();
    table.text('head_branch');          
    table.text('event').notNullable();
    table.timestamp('started_at', { useTz: true });
    table.timestamp('completed_at', { useTz: true });
    table
      .timestamp('ingested_at', { useTz: true })
      .notNullable()
      .defaultTo(knex.fn.now());
    table.index(['repository_id', 'started_at'], 'workflow_runs_repo_started_idx');
  });
}

export async function down(knex) {
  await knex.schema.dropTable('workflow_runs');
}
