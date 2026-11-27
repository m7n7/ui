import { Combobox, Field } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

/**
 * A Field that names a Combobox of two fonts.
 *
 * @example
 * <ComboboxField />
 */
const ComboboxField: FC = () => {
  const [font, setFont] = useState<string | undefined>("fira-code")

  return (
    <Field
      className="max-width-sm"
      label="Text font"
      description="The font of the UI and the prose">
      <Combobox
        groups={[
          {
            items: [
              { value: "jetbrains-mono", label: "JetBrains Mono" },
              { value: "fira-code", label: "Fira Code" },
            ],
          },
        ]}
        value={font}
        onChange={setFont}
      />
    </Field>
  )
}

export { ComboboxField }
