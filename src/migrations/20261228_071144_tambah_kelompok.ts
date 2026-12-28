import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`docs\` ADD \`kelompok\` text;`)
  await db.run(sql`ALTER TABLE \`_docs_v\` ADD \`version_kelompok\` text;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`ALTER TABLE \`docs\` DROP COLUMN \`kelompok\`;`)
  await db.run(sql`ALTER TABLE \`_docs_v\` DROP COLUMN \`version_kelompok\`;`)
}
