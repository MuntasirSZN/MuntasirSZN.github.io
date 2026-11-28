import { defineConfig } from "oxlint";

export default defineConfig({
  categories: {
    correctness: "error",
    perf: "warn",
  },
  env: {
    builtin: true,
  },
  plugins: ["typescript", "unicorn", "oxc", "eslint", "import", "jsdoc", "promise", "node", "vue"],
  rules: {},
});
