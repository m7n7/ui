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
  ".node-test/utils/**/*.{ts,tsx}",
]
const DEV_FILES = [
  "eslint.config.js",
  ".node-test/*.js",
  "postcss.config.js",
  "stylelint.config.js",
  "docs/site/webpack.config.js",
  "docs/site/.webpack/**/*.ts",
  "tools/**/*.ts",
]

/*
 * The imports each part of `src/` may not make. A later block replaces an
 * earlier one's `no-restricted-imports`, so each block lists all of its own
 */
const REACT_PATHS = reactConfig.rules["no-restricted-imports"][1].paths

const NO_SELF_IMPORT = {
  name: "@mtnt/ui",
  message: "Import the module by its path inside the kit",
}

const NO_SELF_SUBPATH_IMPORT = {
  group: ["@mtnt/ui/*"],
  message: "Import the module by its path inside the kit",
}

const NO_SITE_IMPORT = {
  group: ["@self/*"],
  message: "The kit never imports the docs site. The site imports the kit",
}

const NO_FEATURE_IMPORT = {
  group: ["**/features/**"],
  message:
    "A component or a hook never imports a feature. The feature composes it",
}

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
    // The kit never imports the docs site, including its docs: the site
    // imports them
    files: ["src/**/*.{ts,tsx}"],
    rules: {
      "no-restricted-imports": [
        "error",
        { paths: REACT_PATHS, patterns: [NO_SITE_IMPORT] },
      ],
    },
  },
  {
    // The kit never imports itself. Only its docs import it by name, as a
    // reader does
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/**/docs/**"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [...REACT_PATHS, NO_SELF_IMPORT],
          patterns: [NO_SELF_SUBPATH_IMPORT, NO_SITE_IMPORT],
        },
      ],
    },
  },
  {
    // A feature composes components and hooks, never the other way
    files: ["src/components/**/*.{ts,tsx}", "src/hooks/**/*.{ts,tsx}"],
    ignores: ["src/**/docs/**"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          paths: [...REACT_PATHS, NO_SELF_IMPORT],
          patterns: [NO_SELF_SUBPATH_IMPORT, NO_SITE_IMPORT, NO_FEATURE_IMPORT],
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
