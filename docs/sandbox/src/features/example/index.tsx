import { Checkbox, CodeBlock, GridBlock, Heading, Tabs } from "@asd14/ui"
import { useSettings } from "@self/features/settings/index.ts"
import { InlineCode } from "@self/ui/inline-code/index.tsx"
import { useState } from "react"
import type { FC, ReactNode } from "react"

import css from "./index.module.css"

type ExampleProps = {
  title: string
  /** One sentence that says what to look at, under the title */
  description?: string
  /**
   * The usage the example teaches, written by hand as valid TSX the reader can
   * copy, eg. `<CheckIcon />`. Include the state it needs, eg. a `useState`.
   * The CodeBlock shows it without the whitespace around it
   */
  code: string
  /**
   * The live view. It may be computed, eg. a loop over every icon, while
   * `code` shows 2 or 3 literal usages
   */
  children: ReactNode
  /**
   * Whether the example's Grid shows at first
   *
   * @default false
   */
  defaultShowGrid?: boolean
}

/**
 * One example: its title, its description, then two Tabs. The "View" tab
 * shows the example in a GridBlock, in the grid style of the settings. The
 * "Grid" checkbox sits in the Tabs toolbar. The heading names the example, so the GridBlock takes no title. The "Code" tab
 * shows `code`.
 *
 * @example
 * <Example
 *   title="Variants"
 *   description="A raised button casts the shadow."
 *   code={`
 * <Button>Save</Button>
 * <Button variant="ghost">Skip</Button>
 * `}>
 *   <Button>Save</Button>
 *   <Button variant="ghost">Skip</Button>
 * </Example>
 */
const Example: FC<ExampleProps> = ({
  title,
  description,
  code,
  children,
  defaultShowGrid = false,
}) => {
  const [{ gridStyle }] = useSettings()
  const [isGridShown, setIsGridShown] = useState(defaultShowGrid)

  return (
    <section className={css["example"]}>
      <Heading level={2}>{title}</Heading>
      {description !== undefined && (
        <p className={css["description"]}>
          <InlineCode text={description} />
        </p>
      )}
      <Tabs
        aria-label={title}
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
              <GridBlock
                className={css["sample"]}
                isGridShown={isGridShown}
                gridStyle={gridStyle}>
                {children}
              </GridBlock>
            ),
          },
          {
            value: "code",
            label: "Code",
            content: <CodeBlock>{code.trim()}</CodeBlock>,
          },
        ]}
      />
    </section>
  )
}

export { Example }
export type { ExampleProps }
