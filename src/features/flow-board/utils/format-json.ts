/** The columns a value may take on one line, so it fits a card and the drawer */
const LINE_COLUMNS = 40

const isObject = (value: unknown): value is object =>
  typeof value === "object" && value !== null

/** Write an object or an array on one line, eg. `{ "type": "number" }` */
const toLine = (value: object): string => {
  if (Array.isArray(value)) {
    return `[${value.map(item => JSON.stringify(item)).join(", ")}]`
  }
  const fields = Object.entries(value)
    .filter(([, item]) => item !== undefined)
    .map(([key, item]) => `${JSON.stringify(key)}: ${JSON.stringify(item)}`)

  return fields.length === 0 ? "{}" : `{ ${fields.join(", ")} }`
}

type Limits = {
  /** The items to write of each array */
  maxItems: number
  /** The keys to write of each object */
  maxKeys: number
}

const NO_LIMITS: Limits = { maxItems: Infinity, maxKeys: Infinity }

const formatValue = (
  value: unknown,
  indent: string,
  limits: Limits
): string => {
  if (!isObject(value)) return JSON.stringify(value)

  const isArray = Array.isArray(value)
  const entries = Object.entries(value).filter(
    ([, item]) => isArray || item !== undefined
  )
  const max = isArray ? limits.maxItems : limits.maxKeys

  const line =
    entries.length > max || entries.some(([, item]) => isObject(item))
      ? undefined
      : toLine(value)
  if (line !== undefined && line.length <= LINE_COLUMNS) return line

  const inner = `${indent}  `
  const [open, close] = isArray ? ["[", "]"] : ["{", "}"]
  const lines = entries
    .slice(0, max)
    .map(
      ([key, item]) =>
        `${inner}${isArray ? "" : `${JSON.stringify(key)}: `}${formatValue(item, inner, limits)}`
    )
  const rest =
    entries.length > max ? `,\n${inner}… ${entries.length - max} more` : ""

  return `${open}\n${lines.join(",\n")}${rest}\n${indent}${close}`
}

/**
 * Format a JSON value with 2 spaces a level. An object or an array without
 * others inside it takes one line, when it fits 40 columns.
 *
 * @example
 * formatJSON({ type: "object", properties: { bid: { type: "number" } } })
 * // {
 * //   "type": "object",
 * //   "properties": {
 * //     "bid": { "type": "number" }
 * //   }
 * // }
 */
const formatJSON = (value: unknown): string => formatValue(value, "", NO_LIMITS)

/**
 * Format the start of a JSON value, as `formatJSON` does. Each array and each object
 * ends with how many items or keys it leaves out, so the text of a long list stays
 * short.
 *
 * @example
 * formatJSONPreview([155.2, 155.3, 155.4], { maxItems: 2, maxKeys: 12 })
 * // [
 * //   155.2,
 * //   155.3,
 * //   … 1 more
 * // ]
 */
const formatJSONPreview = (value: unknown, limits: Limits): string =>
  formatValue(value, "", limits)

export { formatJSON, formatJSONPreview }
