import { Button, CommandPalette } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const COMMANDS = [
  {
    id: "add-class",
    title: "Add class",
    description: "Add a class to the ontology",
    group: "Classes",
  },
  {
    id: "rename-class",
    title: "Rename class",
    description: "Rename the selected class and its links",
    group: "Classes",
  },
  {
    id: "add-link",
    title: "Add link",
    description: "Link the selected class to another",
    group: "Links",
  },
  {
    id: "export-owl",
    title: "Export as OWL",
    description: "Write the ontology to an .owl file",
    group: "File",
  },
]

const NotModal: FC = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedId, setSelectedId] = useState<string>()

  return (
    <>
      <Button
        variant="secondary"
        onClick={() => {
          setIsOpen(true)
        }}>
        Open
      </Button>
      <p className="font-mono">Selected: {selectedId ?? "none"}</p>
      <CommandPalette
        aria-label="Commands"
        items={COMMANDS}
        isOpen={isOpen}
        isModal={false}
        onChange={setIsOpen}
        onSelect={setSelectedId}
        placeholder="Search commands"
      />
    </>
  )
}

export { NotModal }
