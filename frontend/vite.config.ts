import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import { defineConfig } from "vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig({
  plugins: [tanstackStart(), nitro({ preset: "vercel" }), tailwindcss(), viteReact()],
  build: {
    target: "chrome83",
    rolldownOptions: {
      onLog(level, log, defaultHandler) {
        const text = `${log.code ?? ""} ${log.message ?? ""} ${log.id ?? ""}`.replaceAll("\\", "/");

        if (
          level === "warn" &&
          text.includes("MODULE_LEVEL_DIRECTIVE") &&
          text.includes("node_modules/")
        ) {
          return;
        }

        defaultHandler(level, log);
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
});
