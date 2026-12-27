import path from "node:path";

import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { "@": path.resolve(import.meta.dirname, "./src") },
  },
  // The generated Supabase client falls back to process.env, which browsers don't have. With
  // this, a missing VITE_SUPABASE_* variable gives that client's own error message.
  define: { "process.env": "{}" },
  server: { port: 8080 },
});
