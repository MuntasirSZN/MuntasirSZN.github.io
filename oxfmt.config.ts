import { defineConfig } from "oxfmt";

export default defineConfig({
  ignorePatterns: ["**/dist/**", "**/.astro/**", "public/google*"],
  vueIndentScriptAndStyle: true,
  astro: true,
  sortImports: true,
});
