import { createApp } from "vue";
import App from "./App.vue";
import { syncQueue } from "./sync";

syncQueue(); // Sync au démarrage
window.addEventListener("online", syncQueue); // Sync au retour en ligne

createApp(App).mount("#app");
