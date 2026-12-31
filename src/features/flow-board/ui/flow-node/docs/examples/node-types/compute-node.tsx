import { CpuIcon, Field, NodejsIcon, Textarea } from "@mtnt/ui"
import { FlowNode, Variables } from "@mtnt/ui/flow-board"
import type { NodeFormProps, NodeProps } from "@mtnt/ui/flow-board"
import type { FC } from "react"

import { useCodeModule } from "./code-module.ts"
import { TextField } from "./text-field.tsx"

type ComputeData = {
  name: string
  /** What the code does, in one sentence. The node shows it */
  description: string
  /**
   * A JavaScript module. `compute` gets the inputs, eg.
   * `{ quotes: { postgres: [] } }`, and returns the outputs, eg. `{ days: [] }`.
   * `powerline` fills the status line of the node (optional)
   */
  code: string
}

/**
 * Runs JavaScript. A call to an API is a compute node too, with a `fetch` in its
 * code. The user adds and removes its inputs and outputs in the drawer.
 */
const ComputeNode: FC<NodeProps<ComputeData>> = ({
  data: { name, description, code },
}) => {
  const { backend, mode } = useCodeModule(code)?.powerline ?? {}

  return (
    <FlowNode
      icon={<CpuIcon aria-label="compute" />}
      hue="aqua"
      title={name}
      backend={
        backend ?? (
          <>
            <NodejsIcon />
            node
          </>
        )
      }
      mode={mode}>
      <Variables kind="outputs" />
      <Variables kind="inputs" />
      <p>{description}</p>
    </FlowNode>
  )
}

const ComputeForm: FC<NodeFormProps<ComputeData>> = ({ data, onChange }) => (
  <>
    <TextField
      label="Name"
      description="A verb, eg. find gaps"
      value={data.name}
      onChange={name => {
        onChange({ name })
      }}
    />
    <TextField
      label="Description"
      value={data.description}
      onChange={description => {
        onChange({ description })
      }}
    />
    <Field label="Code" description="Ctrl+Enter saves">
      <Textarea
        rows={18}
        spellCheck={false}
        value={data.code}
        onChange={event => {
          onChange({ code: event.target.value })
        }}
      />
    </Field>
  </>
)

export { ComputeForm, ComputeNode }
export type { ComputeData }
