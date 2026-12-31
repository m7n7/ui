import { isDeepEqual } from "@asd14/m/any-value"
import { read } from "@asd14/m/object"

type JSONSchemaType =
  "string" | "number" | "integer" | "boolean" | "object" | "array" | "null"

/**
 * The part of JSON Schema the board compares an output and an input by. Any other keyword, eg.
 * `pattern`, passes: the backend checks the real value when the flow runs
 */
type JSONSchema = {
  /** Two schemas with the same `$id` always fit */
  readonly $id?: string
  readonly type?: JSONSchemaType | readonly JSONSchemaType[]
  readonly properties?: Readonly<Record<string, JSONSchema>>
  readonly required?: readonly string[]
  readonly items?: JSONSchema
  readonly enum?: readonly unknown[]
  readonly [keyword: string]: unknown
}

const toTypes = ({ type }: JSONSchema): readonly JSONSchemaType[] =>
  type === undefined ? [] : typeof type === "string" ? [type] : type

const formatChoices = (values: readonly unknown[]): string =>
  values.map(value => JSON.stringify(value)).join(" or ")

const formatMismatch = (path: string, problem: string): string =>
  path === "" ? problem : `${path}: ${problem}`

const joinKey = (path: string, key: string): string =>
  path === "" ? key : `${path}.${key}`

const findTypeMismatch = (
  output: JSONSchema,
  input: JSONSchema
): string | undefined => {
  const inputTypes = toTypes(input)
  const isAccepted = (type: JSONSchemaType) =>
    inputTypes.includes(type) ||
    (type === "integer" && inputTypes.includes("number"))
  const wrongType = toTypes(output).find(type => !isAccepted(type))

  return inputTypes.length === 0 || wrongType === undefined
    ? undefined
    : `${wrongType}, expected ${inputTypes.join(" or ")}`
}

const findEnumMismatch = (
  output: JSONSchema,
  input: JSONSchema
): string | undefined => {
  const choices = input.enum
  if (choices === undefined) return undefined

  if (output.enum === undefined) {
    const types = toTypes(output)

    return types.length === 0
      ? undefined
      : `any ${types.join(" or ")}, expected ${formatChoices(choices)}`
  }

  const wrongValue = output.enum.find(
    value => !choices.some(choice => isDeepEqual(choice, value))
  )

  return wrongValue === undefined
    ? undefined
    : `${JSON.stringify(wrongValue)}, expected ${formatChoices(choices)}`
}

const findMismatchAt = (
  output: JSONSchema,
  input: JSONSchema,
  path: string
): string | undefined => {
  if (output.$id !== undefined && output.$id === input.$id) return undefined

  const problem =
    findTypeMismatch(output, input) ?? findEnumMismatch(output, input)
  if (problem !== undefined) return formatMismatch(path, problem)

  if (output.properties !== undefined) {
    for (const key of input.required ?? []) {
      if (read(key, output.properties) === undefined) {
        return formatMismatch(joinKey(path, key), "missing")
      }
      if (output.required?.includes(key) !== true) {
        return formatMismatch(joinKey(path, key), "optional, expected required")
      }
    }

    for (const [key, inputProperty] of Object.entries(input.properties ?? {})) {
      const outputProperty = read(key, output.properties)
      const mismatch =
        outputProperty === undefined
          ? undefined
          : findMismatchAt(outputProperty, inputProperty, joinKey(path, key))
      if (mismatch !== undefined) return mismatch
    }
  }

  return output.items === undefined || input.items === undefined
    ? undefined
    : findMismatchAt(output.items, input.items, `${path}[]`)
}

/**
 * Find why a value of the `output` schema does not fit the `input` schema:
 * the first mismatch, with its path. It returns `undefined` when it fits.
 *
 * It compares `type`, `properties`, `required`, `items` and `enum`. A keyword
 * it does not know, or a schema that says nothing about a part, passes.
 *
 * @example
 * findSchemaMismatch(
 *   { type: "object", properties: { bid: { type: "string" } }, required: ["bid"] },
 *   { type: "object", properties: { bid: { type: "number" } }, required: ["bid"] }
 * )
 * // => "bid: string, expected number"
 *
 * findSchemaMismatch({ type: "integer" }, { type: "number" })
 * // => undefined
 */
const findSchemaMismatch = (
  output: JSONSchema,
  input: JSONSchema
): string | undefined => findMismatchAt(output, input, "")

export { findSchemaMismatch }
export type { JSONSchema, JSONSchemaType }
