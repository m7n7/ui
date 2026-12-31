import type { JSONSchema } from "./schema.js"

/** The type a port shows */
type PortType = "any" | "array" | "boolean" | "number" | "object" | "string"

/**
 * Convert a schema to the type its port shows. A value that may be `null` shows
 * its other type.
 *
 * @example
 * toPortType({ type: ["integer", "null"] }) // => "number"
 */
const toPortType = ({ type }: JSONSchema): PortType => {
  const types = (typeof type === "string" ? [type] : (type ?? []))
    .map(item => (item === "integer" ? "number" : item))
    .filter(item => item !== "null")
  const [first = "any"] = types

  return types.every(item => item === first) ? first : "any"
}

export { toPortType }
export type { PortType }
