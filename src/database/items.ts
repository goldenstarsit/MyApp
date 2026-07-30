import db from "./database";
import type { Item, CreateItemInput } from "../types/item";

export function addItem(input: CreateItemInput): void {
  db.runSync(
    `
    INSERT INTO items (
      name,
      measurement,
      hidden,
      hiddenMonth,
      createdAt
    )
    VALUES (?, ?, 0, NULL, ?)
    `,
    [
      input.name.trim(),
      input.measurement.trim(),
      new Date().toISOString(),
    ]
  );
}

export function getAllItems(): Item[] {
  return db.getAllSync<Item>(
    `
    SELECT *
    FROM items
    ORDER BY name COLLATE NOCASE ASC
    `
  );
}

export function getVisibleItems(): Item[] {
  return db.getAllSync<Item>(
    `
    SELECT *
    FROM items
    WHERE hidden = 0
    ORDER BY name COLLATE NOCASE ASC
    `
  );
}

export function hideItem(
  id: number,
  month: string
): void {
  db.runSync(
    `
    UPDATE items
    SET
      hidden = 1,
      hiddenMonth = ?
    WHERE id = ?
    `,
    [month, id]
  );
}

export function deleteItem(
  id: number
): void {
  db.runSync(
    `
    DELETE FROM items
    WHERE id = ?
    `,
    [id]
  );
}

export function resetHiddenItemsForNewMonth(): void {
  const currentMonth = new Date().toISOString().slice(0, 7);

  db.runSync(
    `
    UPDATE items
    SET
      hidden = 0,
      hiddenMonth = NULL
    WHERE
      hidden = 1
      AND hiddenMonth IS NOT ?
    `,
    [currentMonth]
  );
}
