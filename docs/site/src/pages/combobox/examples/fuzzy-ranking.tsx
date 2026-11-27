import { Combobox } from "@asd14/ui"
import type { FC } from "react"

const FuzzyRanking: FC = () => (
  <div className="max-width-sm">
    <Combobox
      aria-label="Component"
      placeholder="Search components"
      groups={[
        {
          label: "Forms",
          items: [
            { value: "button", label: "Button" },
            { value: "checkbox", label: "Checkbox" },
            { value: "combobox", label: "Combobox" },
          ],
        },
        {
          label: "Content",
          items: [
            { value: "callout", label: "Callout" },
            { value: "code-block", label: "CodeBlock" },
          ],
        },
      ]}
    />
  </div>
)

export { FuzzyRanking }
