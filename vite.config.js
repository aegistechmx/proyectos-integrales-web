import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve("index.html"),
        // La página vive en servicios/index.html para que su URL
        // canónica en Cloudflare Pages sea /servicios/ (con barra final).
        servicios: resolve("servicios/index.html"),
      },
    },
  },
});
