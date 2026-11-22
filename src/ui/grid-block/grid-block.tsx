import { useState } from "react"
import type { FC, ReactNode } from "react"

import css from "./grid-block.module.css"
import { cn } from "../../utils/cn.js"
import { Box } from "../box/box.js"
import { Checkbox } from "../checkbox/checkbox.js"

/**
 * How the grid draws the cells: `lines` on the top and the left edge of each
 * cell, or `chessboard`, every other cell filled
 */
type GridStyle = "lines" | "chessboard"

type GridBlockProps = {
  /** The content, drawn under the grid */
  children: ReactNode
  className?: string
  /**
   * Short label in the title row, eg. "Cells". Leave it out where a heading
   * above already names the block
   */
  title?: string
  /**
   * Whether the grid shows at first. The "Grid" checkbox in the toolbar
   * shows and hides it
   *
   * @default false
   */
  defaultShowGrid?: boolean
  /**
   * Whether the grid shows, set by the parent. The GridBlock then draws no
   * "Grid" checkbox: the parent places its own, eg. in a `Tabs` toolbar.
   * Leave it out to let the checkbox in the toolbar decide
   */
  isGridShown?: boolean
  /**
   * How the grid draws the cells
   *
   * @default "lines"
   */
  gridStyle?: GridStyle
  /**
   * More actions in the toolbar, left of the "Grid" checkbox, eg. a "Code"
   * checkbox
   */
  toolbar?: ReactNode
}

/**
 * Box with a "Grid" checkbox in its toolbar. Checked, it draws the cells over
 * the content, as lines or as a chessboard, so a glyph or a box shows whether
 * it sits on the grid.
 *
 * @example
 * <GridBlock title="Cells">
 *   <pre>One glyph per cell</pre>
 * </GridBlock>
 * <GridBlock
 *   title="Save"
 *   toolbar={
 *     <Checkbox isChecked={isCodeShown} onChange={setIsCodeShown}>
 *       Code
 *     </Checkbox>
 *   }>
 *   <Button>Save</Button>
 * </GridBlock>
 */
const GridBlock: FC<GridBlockProps> = ({
  children,
  className,
  title,
  defaultShowGrid = false,
  gridStyle = "lines",
  isGridShown: controlledIsGridShown,
  toolbar,
}) => {
  const [isOwnGridShown, setIsOwnGridShown] = useState(defaultShowGrid)
  const isControlled = controlledIsGridShown !== undefined
  const isGridShown = controlledIsGridShown ?? isOwnGridShown

  return (
    <Box
      className={cn(css["base"], className)}
      title={title}
      toolbar={
        isControlled ? (
          toolbar
        ) : (
          <>
            {toolbar}
            <Checkbox isChecked={isGridShown} onChange={setIsOwnGridShown}>
              Grid
            </Checkbox>
          </>
        )
      }>
      <div
        className={cn(
          css["canvas"],
          isGridShown && css["canvas-grid"],
          isGridShown && css[`style-${gridStyle}`]
        )}>
        {children}
      </div>
    </Box>
  )
}

GridBlock.displayName = "ASD14GridBlock"

export { GridBlock }
export type { GridBlockProps, GridStyle }
