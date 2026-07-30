import database from "./database";
import type { Item } from "../types/item";

function currentMonth(): string {
  return new Date().toISOString().slice(0, 7);
}

export function addItem(data: {
  name: string;
  measurement: string;
}) {
  database.runSync(
    `INSERT INTO items (
      name,
      measurement,
      hidden_month
    ) VALUES (?, ?, NULL)`,
    [
      data.name.trim(),
      data.measurement.trim(),
    ]
  );
}

export function getVisibleItems(): Item[] {
  return database.getAllSync(
    `SELECT
      id,
      name,
      measurement
    FROM items
    WHERE hidden_month IS NULL
    ORDER BY name COLLATE NOCASE ASC`
  ) as Item[];
}

export function hideItem(
  id: number,
  month: string = currentMonth()
) {
  if (id <= 0) {
    return;
  }

  database.runSync(
    `UPDATE items
     SET hidden_month = ?
     WHERE id = ?`,
    [month, id]
  );
}

export function deleteItem(id: number) {
  if (id <= 0) {
    return;
  }

  database.runSync(
    `DELETE FROM items
     WHERE id = ?`,
    [id]
  );
}

export function resetHiddenItemsForNewMonth() {
  database.runSync(
    `UPDATE items
     SET hidden_month = NULL
     WHERE hidden_month IS NOT NULL
       AND hidden_month <> ?`,
    [currentMonth()]
  );
}
