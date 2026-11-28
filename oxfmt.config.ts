import { defineConfig } from "oxfmt";

export default defineConfig({
  ignorePatterns: ["**/dist/**", "**/.astro/**"],
  vueIndentScriptAndStyle: true,
  astro: true,
  sortImports: true,
});
