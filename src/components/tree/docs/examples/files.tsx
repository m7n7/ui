import { Tree } from "@asd14/ui"
import type { FC } from "react"

const Files: FC = () => (
  <Tree
    items={[
      {
        label: <b>src/</b>,
        children: [
          {
            label: <b>ui/</b>,
            children: [{ label: "tree.tsx" }, { label: "tree.module.css" }],
          },
          { label: "index.ts" },
        ],
      },
      { label: "package.json" },
    ]}
  />
)

export { Files }
