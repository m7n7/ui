import { Box, Button } from "@asd14/ui"
import type { FC } from "react"

const Scrollable: FC = () => (
  <div
    className="flex flex-col"
    // eslint-disable-next-line react/forbid-dom-props -- the parent caps the height, as a popup does
    style={{ maxHeight: "calc(9 * var(--asd14-unit-row))" }}>
    <Box
      title="Log"
      titleVariant="legend"
      isScrollable={true}
      footer={
        <Button variant="link" size="inline">
          Open the log
        </Button>
      }>
      <ol>
        <li>Read the config</li>
        <li>Resolve 42 packages</li>
        <li>Build the styles</li>
        <li>Build the scripts</li>
        <li>Write the types</li>
        <li>Copy the fonts</li>
        <li>Run the tests</li>
        <li>Pack the tarball</li>
      </ol>
    </Box>
  </div>
)

export { Scrollable }
