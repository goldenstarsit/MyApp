import * as SQLite from "expo-sqlite";

const db = SQLite.openDatabaseSync("rms.db");

export function initializeDatabase(): void {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      measurement TEXT NOT NULL,
      hidden INTEGER NOT NULL DEFAULT 0,
      hiddenMonth TEXT,
      createdAt TEXT NOT NULL
    );
  `);
}

export default db;
