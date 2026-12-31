import { ClaudeIcon, Field, LeftBrainIcon, Textarea } from "@mtnt/ui"
import { FlowNode, Output, Variables } from "@mtnt/ui/flow-board"
import type { JSONSchema, NodeFormProps, NodeProps } from "@mtnt/ui/flow-board"
import type { FC } from "react"

import { TextField } from "./text-field.tsx"

type LlmData = {
  name: string
  model: string
  prompt: string
  /** The schema the model must answer in */
  answer: JSONSchema
}

/** Format the id of a model, eg. `claude-sonnet-5-6` as `sonnet 5.6` */
const formatModel = (model: string): string =>
  model.replace(/^claude-/, "").replace(/-(\d+)-(\d+)$/, " $1.$2")

/** Asks a language model for an answer in a schema. The user picks its inputs. */
const LlmNode: FC<NodeProps<LlmData>> = ({
  data: { name, model, prompt, answer },
}) => (
  <FlowNode
    icon={<LeftBrainIcon aria-label="llm" />}
    hue="purple"
    title={name}
    backend={
      <>
        <ClaudeIcon />
        {formatModel(model)}
      </>
    }>
    <Output name="answer" schema={answer} />
    <Variables kind="inputs" />
    <p>{prompt}</p>
  </FlowNode>
)

const LlmForm: FC<NodeFormProps<LlmData>> = ({ data, onChange }) => (
  <>
    <TextField
      label="Name"
      description="A verb, eg. summarize news"
      value={data.name}
      onChange={name => {
        onChange({ name })
      }}
    />
    <TextField
      label="Model"
      value={data.model}
      onChange={model => {
        onChange({ model })
      }}
    />
    <Field label="Prompt">
      <Textarea
        rows={6}
        value={data.prompt}
        onChange={event => {
          onChange({ prompt: event.target.value })
        }}
      />
    </Field>
  </>
)

export { LlmForm, LlmNode }
export type { LlmData }
