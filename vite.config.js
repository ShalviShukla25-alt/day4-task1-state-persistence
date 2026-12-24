
import { defineConfig } from "vite";

export default defineConfig({
  base: "/day4-task1-state-persistence/",

  test: {
    environment: "jsdom",
    globals: true
  }
});
