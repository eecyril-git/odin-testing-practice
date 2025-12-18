import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";
import eslintConfigPrettier from "eslint-config-prettier/flat";
export default defineConfig([
  eslintConfigPrettier,
  {
    files: ["**/*.{js,mjs,cjs}"],
    plugins: { js },
    extends: ["js/recommended", "prettier"],
    languageOptions: { globals: { ...globals.browser, ...globals.node, ...globals.jest, } },
        rules: {
      'no-unused-vars': 'warn',
      'no-undef': 'warn',
    },
  },
]);
