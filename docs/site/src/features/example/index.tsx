import {
  Checkbox,
  cn,
  CodeBlock,
  FileCodeIcon,
  GridBox,
  PaintbrushIcon,
  Tabs,
  TerminalIcon,
} from "@mtnt/ui"
import type { CodeLanguage } from "@mtnt/ui"
import { useSettings } from "@self/features/settings/index.ts"
import { useState } from "react"
import type { FC, ReactNode } from "react"

import css from "./index.module.css"

/**
 * Name a code tab by its language, after an icon: a paintbrush for CSS, a
 * terminal for a shell command, a source file for every other language.
 *
 * @example
 * <TabLabel language="css" /> // => the paintbrush, then "CSS"
 */
const TabLabel: FC<{ language: CodeLanguage }> = ({ language }) => (
  <>
    {language === "css" ? (
      <PaintbrushIcon />
    ) : language === "sh" ? (
      <TerminalIcon />
    ) : (
      <FileCodeIcon />
    )}{" "}
    {language.toUpperCase()}
  </>
)

/** A file of an example, shown in a tab of its own */
type ExampleFile = {
  /** The file's name, eg. `note.module.css`, in its CodeBlock's title row */
  name: string
  /** The file's text, eg. from a `?raw` import */
  code: string
  /**
   * The language of the file, for its colors. It names the tab, eg. `CSS`
   *
   * @default "tsx"
   */
  language?: CodeLanguage
}

type ExampleProps = {
  /** The name of the tabs for screen readers, eg. the heading above them */
  "aria-label": string
  /**
   * The usage the example teaches, written by hand as valid TSX the reader can
   * copy, eg. `<CheckIcon />`. Include the state it needs, eg. a `useState`.
   * The CodeBlock shows it without the whitespace around it, in a tab named
   * TSX. Pass a list of
   * files for an example of several, eg. a component and its CSS module: each
   * file takes a tab, named by its language, and its CodeBlock names the file
   */
  "code": string | readonly ExampleFile[]
  /**
   * The live view. It may be computed, eg. a loop over every icon, while
   * `code` shows 2 or 3 literal usages
   */
  "children": ReactNode
  /**
   * Whether the example draws the grid at first. The "Grid" checkbox in the
   * toolbar changes it after that
   *
   * @default false
   */
  // eslint-disable-next-line react/boolean-prop-naming -- the rule cannot read a quoted key
  "hasGridAtFirst"?: boolean
  /**
   * Whether the toolbar has a "Layers" checkbox, which outlines the keyboard
   * layers in the view, eg. on a page of the keyboard feature
   *
   * @default false
   */
  // eslint-disable-next-line react/boolean-prop-naming -- the rule cannot read a quoted key
  "hasLayersCheckbox"?: boolean
  /**
   * Whether the example takes all of the page's width, in place of the width of
   * the text, eg. for a board of nodes
   *
   * @default false
   */
  // eslint-disable-next-line react/boolean-prop-naming -- the rule cannot read a quoted key
  "isWide"?: boolean
}

/**
 * One example in two Tabs, on a bar. The "View" tab shows the children in a
 * GridBox, in the grid style of the settings, with a "Grid" checkbox in the
 * toolbar, and a "Layers" checkbox when asked for.
 * The "TSX" tab shows `code`. The page writes the heading and the text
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
  hasGridAtFirst = false,
  hasLayersCheckbox = false,
  isWide = false,
}) => {
  const [{ gridStyle }] = useSettings()
  const [tab, setTab] = useState("view")
  const [hasGrid, setHasGrid] = useState(hasGridAtFirst)
  const [areLayersShown, setAreLayersShown] = useState(false)

  return (
    <Tabs
      className={cn(css["example"], isWide && css["is-wide"])}
      variant="bar"
      aria-label={ariaLabel}
      value={tab}
      onChange={setTab}
      toolbar={
        <div className={css["controls"]}>
          {hasLayersCheckbox ? (
            <Checkbox isChecked={areLayersShown} onChange={setAreLayersShown}>
              Layers
            </Checkbox>
          ) : undefined}
          <Checkbox isChecked={hasGrid} onChange={setHasGrid}>
            Grid
          </Checkbox>
        </div>
      }
      tabs={[
        {
          value: "view",
          label: "View",
          content: (
            <GridBox
              className={css["sample"]}
              hasGrid={hasGrid}
              gridStyle={gridStyle}>
              {/* The attribute outlines the layers inside. `contents` keeps
                  the wrapper out of the layout */}
              <div
                className={css["layers"]}
                data-mtnt-keyboard-layers-visible={
                  areLayersShown ? "" : undefined
                }>
                {children}
              </div>
            </GridBox>
          ),
        },
        ...(typeof code === "string"
          ? [
              {
                value: "code",
                label: <TabLabel language="tsx" />,
                // The tab names the language, so the block draws no title
                // row of its own
                content: (
                  <CodeBlock hasTitleRow={false} hasLineNumbers={true}>
                    {code.trim()}
                  </CodeBlock>
                ),
              },
            ]
          : code.map(file => ({
              value: file.name,
              label: <TabLabel language={file.language ?? "tsx"} />,
              content: (
                <CodeBlock
                  language={file.language}
                  title={file.name}
                  hasTitleRow={false}
                  hasLineNumbers={true}>
                  {file.code.trim()}
                </CodeBlock>
              ),
            }))),
      ]}
    />
  )
}

export { Example }
export type { ExampleFile, ExampleProps }
