import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  // Main JS files (your source code)
  {
    files: ["**/*.js"],
    plugins: { js },
    extends: ["js/recommended"],
    languageOptions: {
      globals: globals.browser, // or globals.node if your code runs in Node
      ecmaVersion: 2020,
      sourceType: "commonjs",
    },
    rules: {
      // add any custom rules if needed
    },
  },

  // Test files (Jest)
  {
    files: ["test/**/*.js"],
    languageOptions: {
      globals: {
        test: "readonly",
        describe: "readonly",
        expect: "readonly",
        jest: "readonly",
      },
      ecmaVersion: 2020,
      sourceType: "commonjs",
    },
    rules: {
      // add test-specific rules if needed
    },
  },
]);
