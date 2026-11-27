import path from "node:path"
import {
  reactConfig,
  devConfig,
  getIgnorePatterns,
} from "@asd14/eslint-config/react"

const SRC_FILES = ["src/**/*.{ts,tsx}", "docs/site/src/**/*.{ts,tsx}"]
const TEST_FILES = [
  "src/**/*.test.{ts,tsx}",
  "docs/site/src/**/*.test.{ts,tsx}",
]
const DEV_FILES = [
  "eslint.config.js",
  "jsdom.config.js",
  "css-modules.config.js",
  "postcss.config.js",
  "stylelint.config.js",
  "tools/**/*.ts",
]

/** @type {import("eslint").Linter.Config[]} */
export default [
  {
    ignores: getIgnorePatterns(path.join(import.meta.dirname, ".gitignore")),
  },
  {
    files: SRC_FILES,
    ...reactConfig,
    rules: {
      ...reactConfig.rules,

      // React 19 dropped defaultProps for function components
      "react/require-default-props": "off",
    },
  },
  {
    // The kit never imports itself. Only a component's docs import it by
    // name, as a reader does
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/**/docs/**"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [
            ...reactConfig.rules["no-restricted-imports"][1].paths,
            {
              name: "@asd14/ui",
              message: "Import the module by its path inside the kit",
            },
          ],
          patterns: [
            {
              group: ["@asd14/ui/*"],
              message: "Import the module by its path inside the kit",
            },
          ],
        },
      ],
    },
  },
  {
    // A feature composes components and hooks, never the other way. This
    // block replaces the one above for these files, so it repeats its paths
    files: ["src/components/**/*.{ts,tsx}", "src/hooks/**/*.{ts,tsx}"],
    ignores: ["src/**/docs/**"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [
            ...reactConfig.rules["no-restricted-imports"][1].paths,
            {
              name: "@asd14/ui",
              message: "Import the module by its path inside the kit",
            },
          ],
          patterns: [
            {
              group: ["@asd14/ui/*"],
              message: "Import the module by its path inside the kit",
            },
            {
              group: ["**/features/**"],
              message:
                "A component or a hook never imports a feature. The feature composes it",
            },
          ],
        },
      ],
    },
  },
  {
    files: [...TEST_FILES, ...DEV_FILES],
    ...reactConfig,
    ...devConfig,
    rules: {
      ...reactConfig.rules,
      ...devConfig.rules,

      // React 19 dropped defaultProps for function components
      "react/require-default-props": "off",
    },
  },
]
