import { Combobox } from "@asd14/ui"
import type { FC } from "react"

const FlatList: FC = () => (
  <div className="max-width-sm">
    <Combobox
      aria-label="Font"
      placeholder="Search fonts"
      groups={[
        {
          items: [
            { value: "gohu", label: "Gohu" },
            { value: "jetbrains-mono", label: "JetBrains Mono" },
            { value: "fira-code", label: "Fira Code" },
          ],
        },
      ]}
    />
  </div>
)

export { FlatList }
