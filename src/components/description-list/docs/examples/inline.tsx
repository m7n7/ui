import { DescriptionList } from "@asd14/ui"
import type { FC } from "react"

const Inline: FC = () => (
  <DescriptionList
    items={[
      { term: <kbd>e</kbd>, details: "Edit mode: click a cell to add a block" },
      { term: <kbd>Esc</kbd>, details: "Normal mode, or clear the selection" },
      { term: <kbd>0</kbd>, details: "Take the camera home" },
    ]}
  />
)

export { Inline }
