import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { fileURLToPath } from "url";
import { seoPlugin } from "./scripts/seo/vite-plugin";

const root = path.dirname(fileURLToPath(import.meta.url));

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), seoPlugin()],
  build: {
    rollupOptions: {
      // Second entry: the static /lotrdle/ page (GitHub Pages serves lotrdle/index.html for /lotrdle).
      input: {
        main: path.resolve(root, "index.html"),
        lotrdle: path.resolve(root, "lotrdle/index.html"),
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
