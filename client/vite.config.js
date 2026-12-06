import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

const src = fileURLToPath(new URL("./src", import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    // Absolute imports from src (e.g. "components/Friend"), as in the original CRA setup.
    // "styled-components/*" points to src only for sub-paths, so the npm package still resolves.
    alias: [
      {
        find: /^(api|components|hooks|pages|redux-client|routes|utils|styled-components)\/(.*)$/,
        replacement: `${src}/$1/$2`,
      },
      {
        find: /^(api|components|config|hooks|pages|redux-client|routes|utils|theme)$/,
        replacement: `${src}/$1`,
      },
    ],
  },
  build: {
    // React + MUI vendor chunk is ~190 kB gzip, expected for this stack
    chunkSizeWarningLimit: 700,
  },
  server: { port: 3000 },
  preview: { port: 3000 },
});
