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
        // La página vive en sectores/index.html para que su URL
        // canónica en Cloudflare Pages sea /sectores/ (con barra final).
        sectores: resolve("sectores/index.html"),
        // La página vive en experiencia/index.html para que su URL
        // canónica en Cloudflare Pages sea /experiencia/ (con barra final).
        experiencia: resolve("experiencia/index.html"),
        // La página vive en nosotros/index.html para que su URL
        // canónica en Cloudflare Pages sea /nosotros/ (con barra final).
        nosotros: resolve("nosotros/index.html"),
        // La página vive en contacto/index.html para que su URL
        // canónica en Cloudflare Pages sea /contacto/ (con barra final).
        contacto: resolve("contacto/index.html"),
      },
    },
  },
});
