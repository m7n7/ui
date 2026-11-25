import { Checkbox, CodeBlock, GridBox, Tabs } from "@asd14/ui"
import { useSettings } from "@self/features/settings/index.ts"
import { useState } from "react"
import type { FC, ReactNode } from "react"

import css from "./index.module.css"

type ExampleProps = {
  /** The name of the tabs for screen readers, eg. the heading above them */
  "aria-label": string
  /**
   * The usage the example teaches, written by hand as valid TSX the reader can
   * copy, eg. `<CheckIcon />`. Include the state it needs, eg. a `useState`.
   * The CodeBlock shows it without the whitespace around it
   */
  "code": string
  /**
   * The live view. It may be computed, eg. a loop over every icon, while
   * `code` shows 2 or 3 literal usages
   */
  "children": ReactNode
  /**
   * Whether the example's Grid shows at first
   *
   * @default false
   */
  // eslint-disable-next-line react/boolean-prop-naming -- the rule cannot read a quoted key
  "defaultShowGrid"?: boolean
}

/**
 * One example in two Tabs, on a bar. The "View" tab shows the children in a
 * GridBox, in the grid style of the settings, with a "Grid" checkbox in the
 * toolbar.
 * The "Code" tab shows `code`. The page writes the heading and the text
 * above it.
 *
 * @example
 * ## Variants
 *
 * A raised button casts the shadow.
 *
 * <Example
 *   aria-label="Variants"
 *   code={`
 * <Button>Save</Button>
 * <Button variant="ghost">Skip</Button>
 * `}>
 *   <Button>Save</Button>
 *   <Button variant="ghost">Skip</Button>
 * </Example>
 */
const Example: FC<ExampleProps> = ({
  "aria-label": ariaLabel,
  code,
  children,
  defaultShowGrid = false,
}) => {
  const [{ gridStyle }] = useSettings()
  const [isGridShown, setIsGridShown] = useState(defaultShowGrid)

  return (
    <Tabs
      className={css["example"]}
      variant="bar"
      aria-label={ariaLabel}
      defaultValue="view"
      toolbar={
        <Checkbox isChecked={isGridShown} onChange={setIsGridShown}>
          Grid
        </Checkbox>
      }
      tabs={[
        {
          value: "view",
          label: "View",
          content: (
            <GridBox
              className={css["sample"]}
              isGridShown={isGridShown}
              gridStyle={gridStyle}>
              {children}
            </GridBox>
          ),
        },
        {
          value: "code",
          label: "Code",
          content: <CodeBlock>{code.trim()}</CodeBlock>,
        },
      ]}
    />
  )
}

export { Example }
export type { ExampleProps }
