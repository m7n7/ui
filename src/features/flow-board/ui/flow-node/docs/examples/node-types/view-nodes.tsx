import { read } from "@asd14/m/object"
import { DescriptionList, EyeIcon, Table } from "@mtnt/ui"
import { LinePlot } from "@mtnt/ui/charts"
import { FlowNode, Input } from "@mtnt/ui/flow-board"
import type { NodeFormProps, NodeProps } from "@mtnt/ui/flow-board"
import type { FC } from "react"

import { ANY_ROWS, isRow, toRows } from "./rows.ts"
import { TextField } from "./text-field.tsx"

const formatCell = (value: unknown): string =>
  typeof value === "number" ? String(Number(value.toFixed(2))) : String(value)

type ChartData = {
  name: string
  /** The column of the x axis */
  x: string
  /** The column of the line */
  y: string
}

/** Draws one column of a table as a line. */
const ChartNode: FC<NodeProps<ChartData>> = ({
  data: { name, x, y },
  inputs,
}) => {
  const rows = toRows(inputs["rows"])

  return (
    <FlowNode
      icon={<EyeIcon aria-label="view" />}
      title={name}
      backend="chart"
      columns={62}
      hasRunButton={false}>
      <Input name="rows" schema={ANY_ROWS} />
      <LinePlot
        aria-label={`${y} by ${x}`}
        series={[
          {
            name: y,
            points: rows.map((row, index) => {
              const value = read(y, row)
              return {
                x: index,
                y: typeof value === "number" ? value : undefined,
              }
            }),
          },
        ]}
        rows={7}
        formatX={index => formatCell(read(x, rows[index] ?? {}))}
        formatY={formatCell}
      />
    </FlowNode>
  )
}

const ChartForm: FC<NodeFormProps<ChartData>> = ({ data, onChange }) => (
  <>
    <TextField
      label="Name"
      value={data.name}
      onChange={name => {
        onChange({ name })
      }}
    />
    <TextField
      label="X axis"
      description="A column of the input"
      value={data.x}
      onChange={x => {
        onChange({ x })
      }}
    />
    <TextField
      label="Y axis"
      description="A column of numbers"
      value={data.y}
      onChange={y => {
        onChange({ y })
      }}
    />
  </>
)

type TableData = {
  name: string
  /** The names of the columns, eg. `date, bid` */
  columns: string
}

/** Shows the last 3 rows of a table. */
const TableNode: FC<NodeProps<TableData>> = ({ data, inputs }) => {
  const rows = toRows(inputs["rows"])
  const columns = data.columns.split(",").map(column => column.trim())

  return (
    <FlowNode
      icon={<EyeIcon aria-label="view" />}
      title={data.name}
      backend="table"
      columns={62}
      hasRunButton={false}>
      <Input name="rows" schema={ANY_ROWS} />
      <Table>
        <thead>
          <tr>
            {columns.map(column => (
              <th key={column}>{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.slice(-3).map(row => (
            <tr
              key={columns.map(column => formatCell(read(column, row))).join()}>
              {columns.map(column => (
                <td key={column}>{formatCell(read(column, row))}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </Table>
    </FlowNode>
  )
}

const TableForm: FC<NodeFormProps<TableData>> = ({ data, onChange }) => (
  <>
    <TextField
      label="Name"
      value={data.name}
      onChange={name => {
        onChange({ name })
      }}
    />
    <TextField
      label="Columns"
      description="Their names, with a comma between them"
      value={data.columns}
      onChange={columns => {
        onChange({ columns })
      }}
    />
  </>
)

/** Lists the fields of an object. It has nothing to edit, so it has no form. */
const FieldsNode: FC<NodeProps<{ name: string }>> = ({ data, inputs }) => {
  const [fields] = Object.values(inputs["fields"] ?? {})

  return (
    <FlowNode
      icon={<EyeIcon aria-label="view" />}
      title={data.name}
      backend="fields"
      hasRunButton={false}>
      <Input name="fields" schema={{ type: "object" }} />
      <DescriptionList
        items={Object.entries(isRow(fields) ? fields : {}).map(
          ([term, value]) => ({ term, details: formatCell(value) })
        )}
      />
    </FlowNode>
  )
}

/** Shows a text. It has no form either. */
const TextNode: FC<NodeProps<{ name: string }>> = ({ data, inputs }) => {
  const [text] = Object.values(inputs["text"] ?? {})

  return (
    <FlowNode
      icon={<EyeIcon aria-label="view" />}
      title={data.name}
      backend="text"
      hasRunButton={false}>
      <Input name="text" schema={{ type: "string" }} />
      <p>{typeof text === "string" ? text : "Nothing yet"}</p>
    </FlowNode>
  )
}

export { ChartForm, ChartNode, FieldsNode, TableForm, TableNode, TextNode }
export type { ChartData, TableData }
