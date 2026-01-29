import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";
import js from "@eslint/js";
import tseslint from "typescript-eslint";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
  recommendedConfig: js.configs.recommended,
});

const eslintConfig = [
  // Global ignores
  {
    ignores: [
      "node_modules/**",
      ".next/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
      "**/*.config.js",
      "**/*.config.cjs",
      "**/*.config.mjs",
      "commitlint.config.js",
      ".husky/**",
      "**/*.config.ts", // Ignore TypeScript config files
    ],
  },
  // Base recommended rules
  js.configs.recommended,
  // TypeScript configuration
  ...tseslint.configs.recommended,
  // Main configuration
  {
    files: ["**/*.{js,jsx,ts,tsx}"],
    languageOptions: {
      globals: {
        "React": "readonly"
      },
      parserOptions: {
        ecmaFeatures: {
          jsx: true
        }
      }
    },
    rules: {
      "no-unused-vars": [1, { "args": "after-used", "argsIgnorePattern": "^_" }],
      "@typescript-eslint/no-unused-vars": [1, { "args": "after-used", "argsIgnorePattern": "^_" }]
    }
  },
];

export default eslintConfig;