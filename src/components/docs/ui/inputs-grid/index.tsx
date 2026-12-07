import {
  EmailInput,
  NumberInput,
  PasswordInput,
  SearchInput,
  TextInput,
  Textarea,
} from "@asd14/ui"
import type { TextInputProps } from "@asd14/ui"
import { Fragment } from "react"
import type { FC } from "react"

import css from "./index.module.css"

/** The props every field of the family takes, and the name screen readers read */
type CellProps = Pick<
  TextInputProps,
  "size" | "isInvalid" | "disabled" | "readOnly"
> & {
  "aria-label": string
}

/** A column of a grid: its heading, and the props it passes each field */
type Column = {
  label: string
  props: Omit<CellProps, "aria-label">
}

const SIZES: readonly Column[] = [
  { label: "sm", props: { size: "sm" } },
  { label: "md", props: { size: "md" } },
  { label: "lg", props: { size: "lg" } },
]

const STATES: readonly Column[] = [
  { label: "invalid", props: { isInvalid: true } },
  { label: "disabled", props: { disabled: true } },
  { label: "read-only", props: { readOnly: true } },
]

/** A row of the grid: the field's name, and the field in one state */
type Row = {
  name: string
  Cell: FC<CellProps>
  /** @default true */
  hasSize?: boolean
}

const ROWS: readonly Row[] = [
  {
    name: "TextInput",
    Cell: props => <TextInput {...props} defaultValue="Person" />,
  },
  {
    name: "EmailInput",
    Cell: props => <EmailInput {...props} defaultValue="ada@x.org" />,
  },
  {
    name: "SearchInput",
    Cell: props => <SearchInput {...props} defaultValue="grid" />,
  },
  {
    name: "PasswordInput",
    Cell: props => (
      <PasswordInput {...props} autoComplete="off" defaultValue="gruvbox" />
    ),
  },
  {
    name: "NumberInput",
    Cell: props => <NumberInput {...props} defaultValue={4} />,
  },
  {
    name: "Textarea",
    // `rows` sets its height, so it takes no size
    Cell: props => <Textarea {...props} rows={1} defaultValue="Person" />,
    hasSize: false,
  },
]

/**
 * Every field of the family, one per row, in one grid. A field that differs
 * from the others in its column drifts from the shared look.
 *
 * `sizes` shows each field in `sm`, `md` and `lg`, except Textarea. `states`
 * shows each field at `md` as invalid, disabled and read-only.
 *
 * @example
 * <InputsGrid kind="sizes" />
 */
const InputsGrid: FC<{ kind: "sizes" | "states" }> = ({ kind }) => {
  const columns = kind === "sizes" ? SIZES : STATES
  const rows =
    kind === "sizes" ? ROWS.filter(row => row.hasSize !== false) : ROWS

  return (
    <div className={css["grid"]} data-kind={kind}>
      <span className={css["head"]}>Field</span>
      {columns.map(column => (
        <span key={column.label} className={css["head"]}>
          {column.label}
        </span>
      ))}
      {rows.map(({ name, Cell }) => (
        <Fragment key={name}>
          <span className={css["name"]}>{name}</span>
          {columns.map(column => (
            <div key={column.label}>
              <Cell {...column.props} aria-label={`${name}, ${column.label}`} />
            </div>
          ))}
        </Fragment>
      ))}
    </div>
  )
}

export { InputsGrid }
