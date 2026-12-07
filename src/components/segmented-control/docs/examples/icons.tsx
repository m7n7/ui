import {
  DeviceDesktopIcon,
  Field,
  MoonIcon,
  SegmentedControl,
  SunIcon,
} from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const Icons: FC = () => {
  const [scheme, setScheme] = useState("system")

  return (
    <Field className="max-width-sm" label="Color scheme">
      <SegmentedControl
        aria-label="Color scheme"
        options={[
          { value: "light", label: "Light", icon: <SunIcon /> },
          { value: "system", label: "System", icon: <DeviceDesktopIcon /> },
          { value: "dark", label: "Dark", icon: <MoonIcon /> },
        ]}
        value={scheme}
        onChange={setScheme}
      />
    </Field>
  )
}

export { Icons }
