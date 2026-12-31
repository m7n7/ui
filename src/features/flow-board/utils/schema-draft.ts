import { Ajv } from "ajv"
import type { ErrorObject } from "ajv"

import { formatJSON } from "./format-json.js"
import type { JSONSchema } from "./schema.js"

/** What the user types in the schema form */
type SchemaDraft = {
  /** The JSON Schema, without the example */
  schema: string
  /** A value to check against the schema. Empty for none */
  example: string
}

/** The rows of a run's value an example keeps, so it stays readable */
const EXAMPLE_ITEMS = 3

/** The errors a message lists */
const MAX_ERRORS = 5

/** The characters of a schema or an example. A check of more can block the page */
const MAX_LENGTH = 64 * 1024
const LENGTH_PROBLEM = "Type at most 64 KB"

/**
 * The regular expressions of Ajv. It rejects a wrong one, and matches any text, because
 * one such as `^(a+)+$` can block the page for hours
 */
const buildPassingRegExp = Object.assign(
  (pattern: string, flags: string) => {
    // eslint-disable-next-line no-new -- It throws on a wrong pattern
    new RegExp(pattern, flags)

    return { test: () => true }
  },
  { code: "buildPassingRegExp" }
)

const toList = (value: unknown): readonly unknown[] =>
  Array.isArray(value) ? value : []

/**
 * Convert a value of a run to the text of an example. A list keeps its first 3
 * items.
 */
const toExample = (value: unknown): string =>
  formatJSON(Array.isArray(value) ? value.slice(0, EXAMPLE_ITEMS) : value)

/**
 * Convert a schema to the two texts of its form. The first of its `examples` is
 * the example.
 *
 * @example
 * toSchemaDraft({ type: "number", examples: [155.2] })
 * // => { schema: '{ "type": "number" }', example: "155.2" }
 */
const toSchemaDraft = ({ examples, ...schema }: JSONSchema): SchemaDraft => {
  const [example, ...others] = toList(examples)

  return {
    schema: formatJSON(
      others.length === 0 ? schema : { ...schema, examples: others }
    ),
    example: example === undefined ? "" : formatJSON(example),
  }
}

/** Format the path of an error as code reads it, eg. `/0/bid` as `[0].bid` */
const formatPath = (pointer: string): string =>
  pointer
    .split("/")
    .slice(1)
    .map(key => key.replaceAll("~1", "/").replaceAll("~0", "~"))
    .reduce(
      (path, key) =>
        /^\d+$/.test(key)
          ? `${path}[${key}]`
          : path === ""
            ? key
            : `${path}.${key}`,
      ""
    )

const formatError = ({ instancePath, message, params }: ErrorObject) => {
  const path = formatPath(instancePath)
  const choices: unknown = params["allowedValues"]
  const text = Array.isArray(choices)
    ? `must be one of ${choices.map(String).join(", ")}`
    : (message ?? "is wrong")

  return path === "" ? text : `${path}: ${text}`
}

/** Join the first errors, one per line. Two branches of a schema may repeat one */
const formatErrors = (errors: readonly ErrorObject[]): string => {
  const lines = [...new Set(errors.map(formatError))]

  return lines.slice(0, MAX_ERRORS).join("\n")
}

const toMessage = (error: unknown): string =>
  error instanceof Error ? error.message : String(error)

const isSchemaObject = (value: unknown): value is JSONSchema =>
  typeof value === "object" && value !== null && !Array.isArray(value)

type SchemaReview =
  | { schema: JSONSchema }
  | {
      /** Why the text is not a JSON Schema */
      schemaProblem?: string
      /** Why the example does not fit the schema */
      exampleProblem?: string
    }

const checkSchemaDraft = ({ schema, example }: SchemaDraft): SchemaReview => {
  if (schema.length > MAX_LENGTH) return { schemaProblem: LENGTH_PROBLEM }
  if (example.length > MAX_LENGTH) return { exampleProblem: LENGTH_PROBLEM }

  let parsedSchema: unknown
  try {
    parsedSchema = JSON.parse(schema)
  } catch (error) {
    return { schemaProblem: toMessage(error) }
  }
  if (!isSchemaObject(parsedSchema)) {
    return { schemaProblem: 'Type an object, eg. { "type": "string" }' }
  }

  // One checker per draft: it keeps each schema by its `$id`, and would refuse
  // the next draft of the same one
  const ajv = new Ajv({
    allErrors: true,
    logger: false,
    strictTypes: false,
    strictTuples: false,
    validateFormats: false,
    code: { regExp: buildPassingRegExp },
  })
  // Every key matches every pattern here, so the schemas of two patterns would both
  // apply to it. As a plain word, it still tells `additionalProperties` which keys exist
  ajv.removeKeyword("patternProperties")
  ajv.addKeyword({ keyword: "patternProperties", schemaType: "object" })
  // `$schema` names the version, eg. 2020-12. Ajv knows only draft 7 by its
  // name, and the keywords the versions share work in all of them
  const { $schema: _version, ...checkedSchema } = parsedSchema

  let validate
  try {
    if (ajv.validateSchema(checkedSchema) !== true) {
      return { schemaProblem: formatErrors(ajv.errors?.slice(0, 1) ?? []) }
    }
    validate = ajv.compile(checkedSchema)
  } catch (error) {
    return { schemaProblem: toMessage(error).replace(/^strict mode: /, "") }
  }

  if (example.trim() === "") return { schema: parsedSchema }

  let value: unknown
  try {
    value = JSON.parse(example)
    // It throws on a schema that refers to itself without an end
    if (!validate(value)) {
      return { exampleProblem: formatErrors(validate.errors ?? []) }
    }
  } catch (error) {
    return { exampleProblem: toMessage(error) }
  }

  return {
    schema: {
      ...parsedSchema,
      examples: [value, ...toList(parsedSchema["examples"])],
    },
  }
}

// The drawer asks for the review of each schema of a node on every key press, and
// a check takes a few milliseconds. A draft never changes, so its review holds
const REVIEWS = new WeakMap<SchemaDraft, SchemaReview>()

/**
 * Check what the user typed in the schema form. It returns the schema to save,
 * with the example first in its `examples`, or what is wrong.
 *
 * A keyword JSON Schema does not know is a mistake, eg. `requierd`. A `format`,
 * eg. `date`, and a `pattern` pass without a check of the example.
 *
 * @example
 * reviewSchemaDraft({ schema: '{ "type": "number" }', example: '"155"' })
 * // => { exampleProblem: "must be number" }
 */
const reviewSchemaDraft = (draft: SchemaDraft): SchemaReview => {
  const review = REVIEWS.get(draft) ?? checkSchemaDraft(draft)
  REVIEWS.set(draft, review)

  return review
}

export { reviewSchemaDraft, toExample, toSchemaDraft }
export type { SchemaDraft, SchemaReview }
