import type { FC, ReactNode } from "react"

import css from "./schema-form.module.css"
import { Button } from "../../../../components/button/button.js"
import { Field } from "../../../../components/field/field.js"
import { Textarea } from "../../../../components/textarea/textarea.js"
import { toExample } from "../../utils/schema-draft.js"
import type { SchemaDraft, SchemaReview } from "../../utils/schema-draft.js"

type SchemaFormProps = {
  /** Another field of the variable, above the schema */
  children?: ReactNode
  draft: SchemaDraft
  /** What `reviewSchemaDraft` found in the draft */
  review: SchemaReview
  /** The edges a save breaks, each with why */
  brokenEdges: readonly string[]
  /** The value of the last run, if any */
  lastValue: unknown
  onChange: (draft: SchemaDraft) => void
}

/** Count the rows a text needs, so a short schema leaves Save in view */
const countRows = (text: string, { max }: { max: number }): number =>
  Math.min(Math.max(text.split("\n").length, 3), max)

/** The fields of one variable: its schema, and an example to test it on. */
const SchemaForm: FC<SchemaFormProps> = ({
  children,
  draft,
  review,
  brokenEdges,
  lastValue,
  onChange,
}) => {
  const { schemaProblem, exampleProblem } = "schema" in review ? {} : review
  const hasExample = draft.example.trim() !== ""

  return (
    <div className={css["fields"]}>
      {children}
      <Field
        label="JSON Schema"
        description="Ctrl+Enter saves"
        error={schemaProblem}>
        <Textarea
          rows={countRows(draft.schema, { max: 20 })}
          spellCheck={false}
          value={draft.schema}
          onChange={event => {
            onChange({ ...draft, schema: event.target.value })
          }}
        />
      </Field>
      {brokenEdges.length === 0 ? undefined : (
        <div className={css["broken"]} role="status">
          <p>A save breaks:</p>
          {brokenEdges.map(edge => (
            <p key={edge}>{edge}</p>
          ))}
        </div>
      )}
      <Field
        label="Example"
        description={
          hasExample && schemaProblem === undefined
            ? "Fits the schema"
            : "A value to test the schema on, as JSON"
        }
        error={exampleProblem}>
        <Textarea
          rows={countRows(draft.example, { max: 12 })}
          spellCheck={false}
          value={draft.example}
          onChange={event => {
            onChange({ ...draft, example: event.target.value })
          }}
        />
      </Field>
      {lastValue === undefined ? undefined : (
        <div>
          <Button
            variant="ghost"
            onClick={() => {
              onChange({ ...draft, example: toExample(lastValue) })
            }}>
            Use the last run
          </Button>
        </div>
      )}
    </div>
  )
}

SchemaForm.displayName = "MTNTFlowSchemaForm"

export { SchemaForm }
