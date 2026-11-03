import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  // Same normalisation as src/lib/api.js: no trailing slash, no "/api" suffix
  const apiTarget = (env.VITE_API_URL || "http://localhost:5000")
    .trim()
    .replace(/\/+$/, "")
    .replace(/\/api$/i, "");

  return {
    plugins: [react(), tailwindcss()],

    resolve: {
      alias: {
        "@": path.resolve(import.meta.dirname, "./src"),
      },
    },

    server: {
      // Dev only: forwards /api/* to the backend so the browser never hits a CORS block
      proxy: {
        "/api": { target: apiTarget, changeOrigin: true },
      },
    },
  };
});
