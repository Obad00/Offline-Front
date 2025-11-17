<template>
  <div>
    <h1>Tasks (Offline-First)</h1>

    <input
      v-model="title"
      @keyup.enter="createTask"
      placeholder="Nouvelle tâche"
    />

    <div v-for="t in tasks" :key="t.id" class="task">
      <input type="checkbox" v-model="t.is_done" @change="updateTask(t)" />
      {{ t.title }}
      <button @click="deleteTask(t)">Supprimer</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { taskStore } from "../stores/taskStore";

const tasks = ref([]);
const title = ref("");

async function loadLocalTasks() {
  tasks.value = await taskStore.getTasks();
}

// --- Création d'une tâche ---
async function createTask() {
  if (!title.value.trim()) return;

  const task = {
    id: Date.now(), // id local temporaire
    title: title.value,
    is_done: false,
    operation_id: crypto.randomUUID(),
  };

  await taskStore.addTaskLocally(task);

  // Ajouter dans la file de sync
  await taskStore.queueOperation({
    method: "POST",
    url: "/tasks",
    body: {
      title: task.title,
      is_done: task.is_done,
      operation_id: task.operation_id,
    },
  });

  tasks.value.push(task);
  title.value = "";
}

// --- Mise à jour ---
async function updateTask(task) {
  await taskStore.updateTaskLocally(task);

  await taskStore.queueOperation({
    method: "PUT",
    url: `/tasks/${task.id}`, // <-- id serveur
    body: {
      title: task.title,
      is_done: task.is_done,
    },
  });
}

// --- Suppression ---
async function deleteTask(task) {
  await taskStore.deleteTaskLocally(task.id);

  await taskStore.queueOperation({
    method: "DELETE",
    url: `/tasks/${task.id}`, // <-- id serveur
  });

  tasks.value = tasks.value.filter((t) => t.id !== task.id);
}

onMounted(loadLocalTasks);
</script>
<style scoped>
</style>