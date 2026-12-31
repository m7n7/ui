import { DatabaseIcon, DescriptionList } from "@mtnt/ui"
import { FlowNode, Output } from "@mtnt/ui/flow-board"
import type { NodeFormProps, NodeProps } from "@mtnt/ui/flow-board"
import type { FC } from "react"

import { TextField } from "../../../../flow-node/docs/examples/node-types/text-field.tsx"

type SettingsData = {
  /** The minute of the sale, eg. `09:55` */
  entry: string
  /** The minute that buys back, eg. `10:20` */
  exit: string
  /** The commission of both orders together, in hundredths of a percent */
  commission: string
}

/** Data that comes from a form: the values the reader can turn. */
const SettingsNode: FC<NodeProps<SettingsData>> = ({
  id,
  data: { entry, exit, commission },
}) => (
  <FlowNode
    icon={<DatabaseIcon aria-label="data" />}
    hue="blue"
    title={id}
    backend="form">
    <Output name="settings" schema={{ type: "object" }} />
    <DescriptionList
      items={[
        { term: "entry", details: entry },
        { term: "exit", details: exit },
        { term: "commission", details: `${commission} bp` },
      ]}
    />
  </FlowNode>
)

const SettingsForm: FC<NodeFormProps<SettingsData>> = ({ data, onChange }) => (
  <>
    <TextField
      label="Entry"
      description="The minute it sells dollars, 09:45 to 10:30"
      value={data.entry}
      onChange={entry => {
        onChange({ entry })
      }}
    />
    <TextField
      label="Exit"
      description="The minute it buys them back"
      value={data.exit}
      onChange={exit => {
        onChange({ exit })
      }}
    />
    <TextField
      label="Commission"
      description="For both orders, in hundredths of a percent"
      value={data.commission}
      onChange={commission => {
        onChange({ commission })
      }}
    />
  </>
)

export { SettingsForm, SettingsNode }
export type { SettingsData }
