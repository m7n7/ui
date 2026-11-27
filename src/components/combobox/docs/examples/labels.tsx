import { Combobox } from "@asd14/ui"
import type { FC } from "react"

const Labels: FC = () => (
  <div className="max-width-sm">
    <Combobox
      aria-label="Klasse"
      placeholder="Zoek een klasse"
      groups={[
        {
          label: "Klassen",
          items: [
            { value: "agent", label: "Agent" },
            { value: "person", label: "Persoon" },
          ],
        },
      ]}
      labels={{ trigger: "Lijst openen", empty: "Geen resultaat" }}
    />
  </div>
)

export { Labels }
