import { Button, Fade } from "@asd14/ui"
import type { FC } from "react"

const Default: FC = () => (
  <div className="bg-primary relative">
    <p>
      Five rows over the bottom of a parent that fade its content out: the
      bottom row takes the whole fill, and each row up 20% less. The children
      sit over the rows, at the bottom center, eg. a Button that shows the rest.
      The parent places it: give the parent `position: relative`. The faded rows
      pass the pointer through, so a select still reaches the content under
      them. A line of text, then another, until the fade covers the last five
      rows of the paragraph.
    </p>
    <Fade>
      <Button variant="ghost">Show the rest</Button>
    </Fade>
  </div>
)

export { Default }
