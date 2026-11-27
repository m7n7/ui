import { Combobox } from "@asd14/ui"
import type { FC } from "react"

const Uncontrolled: FC = () => (
  <div className="max-width-sm">
    <Combobox
      aria-label="Theme"
      groups={[
        {
          label: "Themes",
          items: [
            { value: "gruvbox", label: "Gruvbox" },
            { value: "flexoki", label: "Flexoki" },
          ],
        },
      ]}
      defaultValue="gruvbox"
    />
  </div>
)

export { Uncontrolled }
