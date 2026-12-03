import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import eslintConfigPrettier from "eslint-config-prettier";

export default tseslint.config(
  // 1. Carpetas generadas que ESLint ignora
  {
    ignores: ["**/dist/**", "**/node_modules/**", "coverage/**"]
  },

  // 2. Reglas base recomendadas de JS + TypeScript para todo el repo
  js.configs.recommended,
  ...tseslint.configs.recommended,

  // 3. Variables globales de Node para backend y shared
  {
    files: ["apps/api/src/**/*.ts", "packages/shared/src/**/*.ts", "apps/api/tests/**/*.ts"],
    languageOptions: {
      globals: globals.node
    }
  },

  // 4. Variables de navegador + reglas de React solo para el frontend
  {
    files: ["apps/web/src/**/*.{ts,tsx}"],
    languageOptions: {
      globals: globals.browser
    },
    plugins: {
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      "react-refresh/only-export-components": ["warn", { allowConstantExport: true }]
    }
  },

  // 5. Convención útil: permitir parámetros sin usar si empiezan con "_" (ej. _req en Express)
  {
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }
      ]
    }
  },

  // Archivos de configuración CommonJS (ej. commitlint.config.cjs)
  {
    files: ["**/*.cjs"],
    languageOptions: {
      sourceType: "commonjs",
      globals: globals.node
    }
  },

  // 6. SIEMPRE al final: apaga reglas de estilo de ESLint que choquen con Prettier
  eslintConfigPrettier
);
