import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // the lazy three.js chunk is ~900 kB by nature; it loads after first paint
  build: { chunkSizeWarningLimit: 1000 },
});
