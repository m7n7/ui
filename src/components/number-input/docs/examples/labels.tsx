import { NumberInput } from "@asd14/ui"
import type { FC } from "react"

const Labels: FC = () => (
  <div className="max-width-sm">
    <NumberInput
      aria-label="Aantal"
      defaultValue={4}
      labels={{ increment: "Meer", decrement: "Minder" }}
    />
  </div>
)

export { Labels }
