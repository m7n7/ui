type CustomMedia = {
  /** The name, eg. `--asd14-md-up` */
  name: string
  /** The query the name stands for, eg. `(width >= 768px)` */
  query: string
}

/**
 * Find each `@custom-media` rule of a CSS text, in the order of the text. A
 * rule inside a comment does not count.
 *
 * @example
 * findCustomMedia("@custom-media --asd14-md-up (width >= 768px);")
 * // => [{ name: "--asd14-md-up", query: "(width >= 768px)" }]
 */
const findCustomMedia = (css: string): CustomMedia[] =>
  [
    ...css
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .matchAll(/@custom-media\s+(--[\w-]+)\s+([^;]+);/g),
  ].flatMap(([, name, query]) =>
    name && query ? [{ name, query: query.trim() }] : []
  )

export { findCustomMedia }
export type { CustomMedia }
