import {
  GearIcon,
  HomeIcon,
  PencilIcon,
  SquareIcon,
  Toolbar,
  ToolbarButton,
  ToolbarSeparator,
} from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const Modes: FC = () => {
  const [mode, setMode] = useState<"normal" | "edit">("normal")

  return (
    <Toolbar aria-label="Scene">
      <ToolbarButton
        aria-label="Normal"
        shortcut="Esc"
        isPressed={mode === "normal"}
        onClick={() => {
          setMode("normal")
        }}>
        <SquareIcon />
      </ToolbarButton>
      <ToolbarButton
        aria-label="Edit"
        shortcut="e"
        isPressed={mode === "edit"}
        onClick={() => {
          setMode("edit")
        }}>
        <PencilIcon />
      </ToolbarButton>
      <ToolbarSeparator />
      <ToolbarButton aria-label="Home" shortcut="0">
        <HomeIcon />
      </ToolbarButton>
      <ToolbarButton aria-label="Settings" disabled={true}>
        <GearIcon />
      </ToolbarButton>
    </Toolbar>
  )
}

export { Modes }
