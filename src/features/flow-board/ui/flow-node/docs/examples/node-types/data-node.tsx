import {
  DatabaseIcon,
  PostgresqlIcon,
  Radio,
  RadioGroup,
  RedisIcon,
  SqliteIcon,
} from "@mtnt/ui"
import { FlowNode, Input, Output } from "@mtnt/ui/flow-board"
import type { JSONSchema, NodeFormProps, NodeProps } from "@mtnt/ui/flow-board"
import type { FC } from "react"

import { TextField } from "./text-field.tsx"

const BACKEND_ICONS = {
  postgres: <PostgresqlIcon />,
  redis: <RedisIcon />,
  sqlite: <SqliteIcon />,
}

type DataNodeData = {
  name: string
  backend: keyof typeof BACKEND_ICONS
  access: "read" | "write"
  /** The table, or the key in Redis */
  source: string
  /** The schema of what it reads or writes, eg. read from Postgres */
  value: JSONSchema
}

const isBackend = (value: string): value is DataNodeData["backend"] =>
  value in BACKEND_ICONS

/** Reads or writes a table or a key. It shows the columns of a table. */
const DataNode: FC<NodeProps<DataNodeData>> = ({
  data: { name, backend, access, source, value },
}) => {
  const columns = Object.entries(value.items?.properties ?? {})
  const variable = value.type === "array" ? "rows" : "value"

  return (
    <FlowNode
      icon={<DatabaseIcon aria-label="data" />}
      hue="blue"
      title={name}
      backend={
        <>
          {BACKEND_ICONS[backend]}
          {backend}
        </>
      }>
      {access === "read" ? (
        <Output name={variable} schema={value} />
      ) : (
        <Input name={variable} schema={value} />
      )}
      {columns.length === 0 ? <p>{source}</p> : undefined}
      {columns.map(([column, { type }]) => (
        <div key={column} className="flex gap-1">
          <span className="flex-1">{column}</span>
          <span className="text-tertiary">{String(type)}</span>
        </div>
      ))}
    </FlowNode>
  )
}

const DataForm: FC<NodeFormProps<DataNodeData>> = ({ data, onChange }) => (
  <>
    <TextField
      label="Name"
      description="A noun, eg. quotes"
      value={data.name}
      onChange={name => {
        onChange({ name })
      }}
    />
    <RadioGroup
      label="Backend"
      value={data.backend}
      onChange={backend => {
        if (isBackend(backend)) onChange({ backend })
      }}>
      <Radio value="postgres">postgres</Radio>
      <Radio value="sqlite">sqlite</Radio>
      <Radio value="redis">redis</Radio>
    </RadioGroup>
    <TextField
      label="Source"
      description="A table, or a key in Redis"
      value={data.source}
      onChange={source => {
        onChange({ source })
      }}
    />
  </>
)

export { DataForm, DataNode }
export type { DataNodeData }
