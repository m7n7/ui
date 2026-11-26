/**
 * Return the PostCSS config of the design-system build.
 *
 * For the main index.css entry:
 * - It inlines the imports, then replaces each `(--asd14-*)` with its query,
 *   so the shipped stylesheet needs no plugin in the app.
 *
 * For `media.css`:
 * - Leaves as is, so an app can feed its `@custom-media` rules
 *   to its own modules
 *
 * @param {{ file?: { basename: string } }} context
 */
export default context => {
  const commonPlugins = {
    "postcss-import": {},
  }

  if (context.file?.basename === "media.css") {
    return { plugins: commonPlugins }
  }

  return {
    plugins: {
      ...commonPlugins,
      "postcss-custom-media": {},
    },
  }
}
