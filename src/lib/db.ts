import { createBaseTable } from "orchid-orm";
import { orchidORM } from "orchid-orm/node-postgres";

/** Orchid ORM over the same Neon database. Columns are camelCase in code, snake_case in SQL. */
const BaseTable = createBaseTable({ snakeCase: true });

class SavedItemTable extends BaseTable {
  readonly table = "saved_item";
  columns = this.setColumns(
    (t) => ({
      id: t.bigSerial().primaryKey(),
      userId: t.text(),
      kind: t.text(),
      slug: t.text(),
      createdAt: t.timestamp().default(t.sql`now()`),
    }),
    (t) => t.unique(["userId", "kind", "slug"]),
  );
}

class ItemLikeTable extends BaseTable {
  readonly table = "item_like";
  columns = this.setColumns(
    (t) => ({
      id: t.bigSerial().primaryKey(),
      userId: t.text(),
      kind: t.text(),
      slug: t.text(),
      createdAt: t.timestamp().default(t.sql`now()`),
    }),
    (t) => t.unique(["userId", "kind", "slug"]),
  );
}

function createDb() {
  return orchidORM({ databaseURL: process.env.DATABASE_URL, max: 3 }, { savedItem: SavedItemTable, itemLike: ItemLikeTable });
}

const globalForDb = globalThis as unknown as { aistackDb?: ReturnType<typeof createDb> };

/** Created on first use, so builds without DATABASE_URL never connect. */
export function getDb() {
  globalForDb.aistackDb ??= createDb();
  return globalForDb.aistackDb;
}
