import type { JSONSchema } from "./schema.js"

/** The columns an object type may take on one line, so it fits a card */
const LINE_COLUMNS = 40

const NAME_PATTERN = /^[\p{ID_Start}_$][\p{ID_Continue}$]*$/u

const isSchema = (value: unknown): value is JSONSchema =>
  typeof value === "object" && value !== null && !Array.isArray(value)

const formatUnion = (types: readonly string[]): string =>
  types.length === 0 ? "unknown" : types.join(" | ")

const formatFields = (fields: readonly string[], indent: string): string => {
  const line = `{ ${fields.join("; ")} }`

  return line.length <= LINE_COLUMNS && !line.includes("\n")
    ? line
    : `{\n${fields.map(field => `${indent}  ${field}`).join("\n")}\n${indent}}`
}

/** List the types a schema takes, each once, eg. `["number", "null"]` */
const listTypes = (schema: JSONSchema, indent: string): readonly string[] => {
  const branches = schema["anyOf"] ?? schema["oneOf"]
  if (Array.isArray(branches)) {
    return [
      ...new Set(
        branches.filter(isSchema).flatMap(branch => listTypes(branch, indent))
      ),
    ]
  }
  if (schema.enum !== undefined) {
    return schema.enum.map(value => JSON.stringify(value))
  }

  const {
    type = [],
    items = {},
    properties = {},
    required = [],
    additionalProperties,
  } = schema

  const names = (typeof type === "string" ? [type] : type).map(name => {
    if (name === "integer") return "number"

    if (name === "array") {
      const types = listTypes(items, indent)

      // `string | number[]` is a string or a list
      return types.length > 1
        ? `(${formatUnion(types)})[]`
        : `${formatUnion(types)}[]`
    }

    if (name === "object") {
      const fields = Object.entries(properties).map(([key, property]) => {
        const label = NAME_PATTERN.test(key) ? key : JSON.stringify(key)
        const mark = required.includes(key) ? "" : "?"

        return `${label}${mark}: ${formatUnion(listTypes(property, `${indent}  `))}`
      })
      if (fields.length !== 0) return formatFields(fields, indent)

      return isSchema(additionalProperties)
        ? `Record<string, ${formatUnion(listTypes(additionalProperties, indent))}>`
        : "object"
    }

    return name
  })

  return [...new Set(names)]
}

/**
 * Format a schema as the TypeScript type of its values, which is shorter than the
 * schema. It leaves out what a type cannot say, eg. `minimum`.
 *
 * @example
 * formatSchemaType({
 *   type: "array",
 *   items: {
 *     type: "object",
 *     properties: { bid: { type: "number" }, note: { type: "string" } },
 *     required: ["bid"],
 *   },
 * })
 * // => "{ bid: number; note?: string }[]"
 */
const formatSchemaType = (schema: JSONSchema): string =>
  formatUnion(listTypes(schema, ""))

export { formatSchemaType }
