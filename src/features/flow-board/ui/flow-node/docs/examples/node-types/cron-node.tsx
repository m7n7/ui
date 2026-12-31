import { ClockIcon } from "@mtnt/ui"
import { FlowNode, Output } from "@mtnt/ui/flow-board"
import type { NodeFormProps, NodeProps } from "@mtnt/ui/flow-board"
import type { FC } from "react"

import { TextField } from "./text-field.tsx"

type CronData = { name: string; schedule: string; timeZone: string }

/**
 * Starts the flow on a schedule. It gives the planned time, so no other node
 * reads the clock, and the same flow can replay a day of last year.
 */
const CronNode: FC<NodeProps<CronData>> = ({
  data: { name, schedule, timeZone },
}) => (
  <FlowNode
    icon={<ClockIcon aria-label="cron" />}
    hue="orange"
    title={name}
    backend={timeZone}>
    <Output name="plannedAt" schema={{ type: "string" }} />
    <p>{schedule}</p>
  </FlowNode>
)

const CronForm: FC<NodeFormProps<CronData>> = ({ data, onChange }) => (
  <>
    <TextField
      label="Name"
      description="When it starts, eg. mornings"
      value={data.name}
      onChange={name => {
        onChange({ name })
      }}
    />
    <TextField
      label="Schedule"
      description="Minute, hour, day, month, weekday"
      value={data.schedule}
      onChange={schedule => {
        onChange({ schedule })
      }}
    />
    <TextField
      label="Time zone"
      value={data.timeZone}
      onChange={timeZone => {
        onChange({ timeZone })
      }}
    />
  </>
)

export { CronForm, CronNode }
export type { CronData }
