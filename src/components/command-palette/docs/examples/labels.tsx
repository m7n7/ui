import { Button, CommandPalette } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const COMMANDS = [
  {
    id: "add-class",
    title: "Klasse toevoegen",
    description: "Een klasse aan de ontologie toevoegen",
  },
  {
    id: "add-link",
    title: "Link toevoegen",
    description: "De gekozen klasse aan een andere koppelen",
  },
]

const Labels: FC = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedId, setSelectedId] = useState<string>()

  return (
    <>
      <Button
        variant="secondary"
        onClick={() => {
          setIsOpen(true)
        }}>
        Openen
      </Button>
      <p className="font-mono">Gekozen: {selectedId ?? "geen"}</p>
      <CommandPalette
        aria-label="Opdrachten"
        items={COMMANDS}
        isOpen={isOpen}
        onChange={setIsOpen}
        onSelect={setSelectedId}
        placeholder="Opdrachten zoeken"
        labels={{ input: "Zoeken", empty: "Geen resultaat" }}
      />
    </>
  )
}

export { Labels }
