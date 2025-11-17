import { db } from "../db";

export const taskStore = {
  // --- Tâches ---
  async getTasks() {
    return await db.getAll("tasks");
  },

  async addTaskLocally(task) {
    await db.put("tasks", task);
  },

  async updateTaskLocally(task) {
    await db.put("tasks", task);
  },

  async deleteTaskLocally(id) {
    await db.delete("tasks", id);
  },

  // --- Queue de synchronisation ---
  async queueOperation(op) {
    await db.add("queue", op);
  },

  async getQueue() {
    return await db.getAll("queue");
  },

  async removeFromQueue(id) {
    await db.delete("queue", id);
  },
};
