import { Combobox } from "@asd14/ui"
import type { FC } from "react"

const WithoutTheBorder: FC = () => (
  <div className="max-width-sm">
    <Combobox
      aria-label="Term, no border"
      placeholder="Search terms"
      hasPopupBorder={false}
      groups={[
        {
          items: [
            { value: "agent", label: "Agent" },
            { value: "person", label: "Person" },
          ],
        },
      ]}
    />
  </div>
)

export { WithoutTheBorder }
