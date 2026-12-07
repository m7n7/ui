import { DescriptionList } from "@asd14/ui"
import type { FC } from "react"

const Indented: FC = () => (
  <DescriptionList
    layout="indented"
    items={[
      { term: <kbd>e</kbd>, details: "Edit mode: click a cell to add a block" },
      { term: <kbd>Esc</kbd>, details: "Normal mode, or clear the selection" },
      { term: <kbd>?</kbd>, details: "These keys" },
    ]}
  />
)

export { Indented }
