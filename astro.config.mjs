import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import vercel from "@astrojs/vercel";

export default defineConfig({
  // CAMBIO CLAVE: Usamos 'hybrid' en lugar de 'server'
  // Esto mantiene tu web estática y segura, pero permite APIs.
  output: "server",

  site: "https://cv-leogaleano.vercel.app",

  integrations: [tailwind()],

  vite: {
    ssr: {
      external: ["svgo", "@vercel/analytics"],
    },
  },

  adapter: vercel(),
});
