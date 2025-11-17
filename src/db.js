import { openDB } from "idb";

export const db = await openDB("offline-db", 1, {
  upgrade(db) {
    db.createObjectStore("tasks", { keyPath: "id" });
    db.createObjectStore("queue", { keyPath: "id", autoIncrement: true });
  },
});
