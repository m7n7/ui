import { parseKey } from "../../../utils/keys.js"

/**
 * Parse the keys of one shortcut, split at the commas, into the keys `toKey`
 * reads.
 *
 * @throws {Error} When a key is empty, has spaces around it, or names an
 *   unknown modifier
 *
 * @example
 * parseKeys("/,$mod+k", { isApple: true })
 * // => ["/", "meta+k"]
 */
const parseKeys = (
  keys: string,
  { isApple = false }: { isApple?: boolean } = {}
): string[] => keys.split(",").flatMap(key => parseKey(key, { isApple }))

export { parseKeys }
