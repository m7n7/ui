import { ColorSelect, Field } from "@mtnt/ui"
import { useState } from "react"
import type { FC } from "react"

const HUES = ["red", "green", "yellow", "blue", "purple", "aqua", "orange"]

const OPTIONS = ["dark", "light"].flatMap(scheme =>
  HUES.map(hue => ({
    color: `var(--mtnt-${scheme}-${hue})`,
    label: `${scheme}-${hue}`,
  }))
)

const Palette: FC = () => {
  const [color, setColor] = useState("var(--mtnt-dark-aqua)")

  return (
    <Field label="Blocks">
      <ColorSelect
        aria-label="Blocks"
        options={OPTIONS}
        value={color}
        onChange={setColor}
      />
    </Field>
  )
}

export { Palette }
