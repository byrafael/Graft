import { mysqlTable, varchar, timestamp, text, mysqlEnum } from 'drizzle-orm/mysql-core';
import { createId } from '@paralleldrive/cuid2';

export const repositories = mysqlTable('repositories', {
  id: varchar('id', { length: 128 })
    .$defaultFn(() => createId())
    .primaryKey(),
  name: varchar('name', { length: 256 }).notNull(),
  origin: varchar('origin', { length: 512 }).notNull(),
  storageMode: mysqlEnum('storage_mode', ['local', 'github', 'graftserver']).notNull(),
  baseUrl: varchar('base_url', { length: 512 }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().onUpdateNow().notNull(),
});

export const commits = mysqlTable('commits', {
  id: varchar('id', { length: 128 })
    .$defaultFn(() => createId())
    .primaryKey(),
  repoId: varchar('repo_id', { length: 128 }).notNull(),
  sha: varchar('sha', { length: 40 }).notNull(),
  message: text('message').notNull(),
  author: varchar('author', { length: 256 }).notNull(),
  date: timestamp('date').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
