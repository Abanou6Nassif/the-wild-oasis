// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";

export default defineConfig({
  plugins: [
    react(),
    babel({
      // Keep builds fast by only targeting your source code
      include: /\.(jsx|ts|tsx)$/,
      exclude: /node_modules/,
      plugins: [
        [
          "babel-plugin-styled-components",
          { displayName: true, pure: true, fileName: false },
        ],
      ],
    }),
  ],
});
