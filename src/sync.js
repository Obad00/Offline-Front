import { taskStore } from "./stores/taskStore";

export async function syncQueue() {
  if (!navigator.onLine) return;

  const ops = await taskStore.getQueue();

  for (let op of ops) {
    try {
      const res = await fetch(import.meta.env.VITE_API_URL + op.url, {
        method: op.method,
        headers: { "Content-Type": "application/json" },
        body: op.body ? JSON.stringify(op.body) : null,
      });

      if (res.ok) {
        const data = await res.json();

        if (op.method === "POST") {
          // Mettre à jour l'id local avec l'id serveur
          await taskStore.updateTaskLocally({
            ...op.body,
            id: data.id, // id réel serveur
          });
        }

        console.log("✔ Synced:", op.method, op.url);
        await taskStore.removeFromQueue(op.id);
      } else {
        const err = await res.json();
        console.warn("❌ Sync failed:", err);
      }
    } catch (err) {
      console.warn("❌ Sync failed → retry later");
    }
  }
}
