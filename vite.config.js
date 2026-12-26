import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// `npm run build` ships separate, cacheable files.
// `npm run build:preview` folds the artwork into the bundle, for hosting as a handful of files.
export default defineConfig(({ mode }) => ({
  base: "./",
  plugins: [react(), tailwindcss()],
  build: mode === "preview"
    ? { outDir: process.env.VITE_FIT === "figma" ? "dist-preview" : "dist-onescreen", assetsInlineLimit: (file) => !file.endsWith(".mp3"), chunkSizeWarningLimit: 4000,
        rollupOptions: { output: { entryFileNames: "footer.js", assetFileNames: "[name][extname]" } } }
    : {},
}));
