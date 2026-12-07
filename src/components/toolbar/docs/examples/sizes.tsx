import { GearIcon, HomeIcon, Toolbar, ToolbarButton } from "@asd14/ui"
import type { FC } from "react"

const Sizes: FC = () => (
  <div className="flex flex-col gap-1">
    {(["sm", "md", "lg"] as const).map(size => (
      <Toolbar key={size} aria-label={`Size ${size}`} size={size}>
        <ToolbarButton aria-label="Home">
          <HomeIcon />
        </ToolbarButton>
        <ToolbarButton aria-label="Settings">
          <GearIcon />
        </ToolbarButton>
      </Toolbar>
    ))}
  </div>
)

export { Sizes }
