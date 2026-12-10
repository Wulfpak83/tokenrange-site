import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import path from "node:path";

export default defineConfig({
  base: "./",
  plugins: [react(), tailwind()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
      /* Preact keeps the islands under the 170 KB gzip budget; the code is plain React API. */
      "react-dom/client": "preact/compat/client",
      "react-dom": "preact/compat",
      "react/jsx-runtime": "preact/jsx-runtime",
      react: "preact/compat",
    },
  },
  build: {
    outDir: path.resolve(__dirname, "../assets/js"),
    emptyOutDir: true,
    cssCodeSplit: false,
    lib: false,
    rollupOptions: {
      input: path.resolve(__dirname, "src/main.tsx"),
      output: { entryFileNames: "islands.js", assetFileNames: "islands.[ext]", inlineDynamicImports: true, format: "es" },
    },
  },
});
