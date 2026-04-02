import { defineConfig } from "vite";

export default defineConfig({
  server: {
    proxy: {
      "/openlib": {
        target: "https://openlibrary.org",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/openlib/, ""),
      },
    },
  },
});
