import glsl from "vite-plugin-glsl";
import { defineConfig } from "vite";
import { resolve } from "path";
import eslint from "vite-plugin-eslint";

export default defineConfig({
  root: "src",
  publicDir: resolve(__dirname, "public"),
  build: {
    rollupOptions: {
      input: {
        routes: resolve(__dirname, "src/routes/index.html"),
        maze: resolve(__dirname, "src/maze/index.html"),
        hexas: resolve(__dirname, "src/hexas/index.html"),
        fell: resolve(__dirname, "src/fell/index.html"),
        particles1: resolve(__dirname, "src/particles1/index.html"),
        particles2: resolve(__dirname, "src/particles2/index.html"),
        particles3: resolve(__dirname, "src/particles3/index.html"),
        main: resolve(__dirname, "src/index.html"),
      },
    },
    emptyOutDir: true,
    outDir: resolve(__dirname, 'dist'),
  },
  plugins: [
    glsl(),
    eslint({
      useEslintrc: false,
      overrideConfig: {
        parser: "@typescript-eslint/parser",
        // plugins: ["prettier"],
        // extends: ["eslint:recommended", "plugin:prettier/recommended"],
        env: {
            browser: true,
        }
      },
    }),
  ],
});
