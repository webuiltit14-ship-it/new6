import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { fileURLToPath } from "url";
import cssInjectedByJsPlugin from "vite-plugin-css-injected-by-js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// https://vitejs.dev/config/
// Asset URLs must match where the app is hosted. For GitHub Pages project sites
// set VITE_BASE_URL=/your-repo-name/ in .env.production before build.
// Use ./ when unsure (works from subpaths; for root-only hosting set VITE_BASE_URL=/)
const base =
  process.env.VITE_BASE_URL !== undefined && process.env.VITE_BASE_URL !== ""
    ? process.env.VITE_BASE_URL
    : "./";

export default defineConfig(() => ({
  // Resolve index.html from this file’s folder (app root), not only process.cwd()
  root: __dirname,
  base,
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [
    react(),
    // Ship CSS inside the JS bundle so styling doesn't depend on a separate .css request (helps bad asset paths / hosts).
    cssInjectedByJsPlugin(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
