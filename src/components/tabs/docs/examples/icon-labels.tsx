import { FileIcon, GearIcon, Tabs } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const IconLabels: FC = () => {
  const [tab, setTab] = useState("files")

  return (
    <Tabs
      value={tab}
      onChange={setTab}
      aria-label="Project"
      tabs={[
        {
          value: "files",
          label: (
            <>
              <FileIcon /> Files
            </>
          ),
          content: <p>Every file of the project.</p>,
        },
        {
          value: "settings",
          label: (
            <>
              <GearIcon /> Settings
            </>
          ),
          content: <p>How the project builds.</p>,
        },
      ]}
    />
  )
}

export { IconLabels }
