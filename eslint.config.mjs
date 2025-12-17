import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettierConfig from "eslint-config-prettier";

export default defineConfig([
  // Next.js recommended
  ...nextVitals,
  ...nextTs,
  prettierConfig,

  // Global ignores
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "node_modules/**",
    "next-env.d.ts",
  ]),

  // Custom rules overrides
  {
    rules: {
      // TypeScript: allow any as warning
      "@typescript-eslint/no-explicit-any": "warn",

      // Example React rules
      "react/react-in-jsx-scope": "off", // Next.js handles React automatically
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
      "react/no-unescaped-entities": "warn",

      // Example: prefer consistent type imports
      "@typescript-eslint/consistent-type-imports": [
        "warn",
        { prefer: "type-imports" },
      ],
    },
  },
]);
