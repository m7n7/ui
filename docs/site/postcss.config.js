import { fileURLToPath } from "node:url"
import { getPostcssConfig } from "@asd14/vblocks/postcss"
import postcssGlobalData from "@csstools/postcss-global-data"

const MEDIA = fileURLToPath(import.meta.resolve("@asd14/ui/media.css"))

/**
 * Return the PostCSS config of the docs site. PostCSS processes each file alone,
 * so without `postcssGlobalData` a CSS module cannot use
 * `@media (--asd14-md-up)`.
 *
 * @param {{ mode: "production" | "development" | "none" }} api
 */
export default api => ({
  plugins: [
    // First, so postcss-preset-env finds the `(--name)` definitions it replaces
    postcssGlobalData({ files: [MEDIA] }),
    ...getPostcssConfig(api).plugins,
  ],
})
