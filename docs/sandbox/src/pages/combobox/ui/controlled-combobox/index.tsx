import { Combobox } from "@asd14/ui"
import type { ComboboxGroup } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

type ControlledComboboxProps = {
  label: string
  groups: readonly ComboboxGroup[]
  initialValue?: string
  placeholder?: string
  hasPopupBorder?: boolean
}

/**
 * A Combobox that keeps its pick, and a line under it that names the pick.
 *
 * @example
 * <ControlledCombobox label="Term" groups={ONTOLOGY_GROUPS} />
 */
const ControlledCombobox: FC<ControlledComboboxProps> = ({
  label,
  groups,
  initialValue,
  placeholder,
  hasPopupBorder,
}) => {
  const [value, setValue] = useState(initialValue)

  return (
    <div className="stack-1 max-width-sm font-mono">
      <Combobox
        aria-label={label}
        groups={groups}
        value={value}
        onChange={setValue}
        placeholder={placeholder}
        hasPopupBorder={hasPopupBorder}
      />
      <span>{value === undefined ? "Picked none" : `Picked ${value}`}</span>
    </div>
  )
}

export { ControlledCombobox }
