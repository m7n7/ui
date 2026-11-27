import { Combobox } from "@asd14/ui"
import type { FC } from "react"

const GroupedItems: FC = () => (
  <div className="max-width-sm">
    <Combobox
      aria-label="Term"
      placeholder="Search terms"
      groups={[
        {
          label: "Classes",
          items: [
            { value: "agent", label: "Agent" },
            { value: "organization", label: "Organization" },
            { value: "person", label: "Person" },
          ],
        },
        {
          label: "Properties",
          items: [
            { value: "has-member", label: "hasMember" },
            { value: "has-name", label: "hasName" },
          ],
        },
      ]}
    />
  </div>
)

export { GroupedItems }
