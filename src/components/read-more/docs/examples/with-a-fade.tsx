import { ReadMore } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const WithAFade: FC = () => {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <ReadMore
      maxLines={6}
      hasFade={true}
      isExpanded={isExpanded}
      onChange={setIsExpanded}>
      <ul>
        <li>Box: a frame of lines, with a title in its top line</li>
        <li>Button: an action, in one of 5 variants</li>
        <li>Callout: a note beside the text, with an icon and a tone</li>
        <li>Checkbox: an option the user turns on or off</li>
        <li>CodeBlock: code with its syntax colored, and a copy button</li>
        <li>Combobox: an input that filters a list of options</li>
        <li>Dialog: a window over the page, which takes the focus</li>
        <li>Drawer: a panel that slides in from an edge</li>
        <li>Field: a label, a control and its message</li>
      </ul>
    </ReadMore>
  )
}

export { WithAFade }
