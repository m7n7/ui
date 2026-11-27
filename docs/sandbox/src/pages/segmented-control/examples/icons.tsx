import {
  DeviceDesktopIcon,
  MoonIcon,
  SegmentedControl,
  SunIcon,
} from "@asd14/ui"
import type { FC } from "react"

const Icons: FC = () => (
  <SegmentedControl
    aria-label="Color scheme"
    options={[
      { value: "light", label: "Light", icon: <SunIcon /> },
      { value: "system", label: "System", icon: <DeviceDesktopIcon /> },
      { value: "dark", label: "Dark", icon: <MoonIcon /> },
    ]}
    defaultValue="system"
  />
)

export { Icons }
