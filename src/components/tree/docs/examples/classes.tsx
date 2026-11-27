import { Tree } from "@asd14/ui"
import type { FC } from "react"

const Classes: FC = () => (
  <Tree
    items={[
      {
        label: "Thing",
        children: [
          {
            label: "Agent",
            children: [
              { label: "Person" },
              {
                label: "Organization",
                children: [{ label: "Company" }, { label: "University" }],
              },
            ],
          },
          { label: "Place", children: [{ label: "City" }] },
          { label: "Event" },
        ],
      },
    ]}
  />
)

export { Classes }
