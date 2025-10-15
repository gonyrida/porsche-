import { defineConfig } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import AutoImport from "unplugin-auto-import/vite";

import { glob } from "glob";

const rootDir = path.dirname(fileURLToPath(import.meta.url));

// Find all HTML files and create entry points
const htmlFiles = glob.sync("*.html");
const pages = glob.sync("pages/**/*.html");
const allHtml = [...htmlFiles, ...pages];

const input = allHtml.reduce((acc, file) => {
  const name = path.basename(file, ".html");
  acc[name] = path.resolve(rootDir, file);
  return acc;
}, {});

export default defineConfig({
  base: "./",
  server: {
    port: 3000,
    open: true,
  },
  build: {
    rollupOptions: {
      input,
    },
  },
  resolve: {
    alias: {
      "@assets": path.resolve(rootDir, "./src/assets/assets.js"),
      "@ui": path.resolve(rootDir, "./src/components/ui/index.js"),
      "@components": path.resolve(rootDir, "./src/components/index.js"),
      "@layout": path.resolve(rootDir, "./src/components/layout/index.js"),
      "@data": path.resolve(rootDir, "./src/data"),
    },
  },
  plugins: [
    AutoImport({
      imports: [
        {
          [path.resolve(rootDir, "src/components/base-component.js")]: ["BaseComponent"],
        },
      ],
      dts: true,
    }),
  ],
});
