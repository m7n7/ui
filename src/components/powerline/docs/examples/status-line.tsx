import {
  GearIcon,
  HomeIcon,
  Powerline,
  PowerlineSegment,
  QuestionIcon,
} from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const StatusLine: FC = () => {
  const [isHelpOpen, setIsHelpOpen] = useState(false)

  return (
    <Powerline direction="left">
      <PowerlineSegment
        variant="soft"
        aria-label="Home"
        tooltip={"Home\n0: Take the camera home"}
        onClick={() => {
          // Ease the camera home
        }}>
        <HomeIcon />
      </PowerlineSegment>
      <PowerlineSegment
        variant="soft"
        aria-label="Keys"
        tooltip="Keys"
        tone={isHelpOpen ? "accent" : undefined}
        isPressed={isHelpOpen}
        onClick={() => {
          setIsHelpOpen(!isHelpOpen)
        }}>
        <QuestionIcon />
      </PowerlineSegment>
      <PowerlineSegment variant="soft" aria-label="Settings" tooltip="Settings">
        <GearIcon />
      </PowerlineSegment>
      <PowerlineSegment tooltip={"Zoom\nShift + wheel"}>125%</PowerlineSegment>
    </Powerline>
  )
}

export { StatusLine }
