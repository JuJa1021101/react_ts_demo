import js from "@eslint/js";
import globals from "globals";
import tsPlugin from "@typescript-eslint/eslint-plugin";
import pluginReact from "eslint-plugin-react";
import pluginPrettier from "eslint-plugin-prettier";
import prettierFlat from "eslint-config-prettier/flat";

// Flat config export (avoid importing `eslint/config` to be compatible with installed ESLint)
export default [
  // apply browser globals to project files
  { files: ["**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}"], languageOptions: { globals: globals.browser } },
  // JavaScript recommended rules
  js.configs.recommended,
  // TypeScript recommended rules
  tsPlugin.configs.recommended,
  // React flat recommended
  pluginReact.configs.flat.recommended,
  // eslint-config-prettier flat config to turn off conflicting rules
  prettierFlat,
  // Prettier integration: run Prettier as an ESLint rule
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}"],
    plugins: { prettier: pluginPrettier },
    rules: { "prettier/prettier": ["error", { endOfLine: "auto" }] },
  },
];
