import { useState } from "react"
import type { FC, ReactNode } from "react"

import css from "./grid-box.module.css"
import { cn } from "../../utils/cn.js"
import { Box } from "../box/box.js"
import { Checkbox } from "../checkbox/checkbox.js"

/**
 * How the grid draws the cells: `lines` on the top and the left edge of each
 * cell, or `chessboard`, every other cell filled
 */
type GridStyle = "lines" | "chessboard"

type GridBoxProps = {
  /** The content, drawn under the grid */
  children: ReactNode
  className?: string
  /**
   * Short label in the title row, eg. "Cells". Leave it out where a heading
   * above already names the block
   */
  title?: string
  /**
   * Whether the box draws the grid at first. The "Grid" checkbox in the
   * toolbar shows and hides it
   *
   * @default false
   */
  defaultHasGrid?: boolean
  /**
   * Whether the box draws the grid, set by the parent. The GridBox then draws
   * no "Grid" checkbox: the parent places its own, eg. in a `Tabs` toolbar.
   * Leave it out to let the checkbox in the toolbar decide
   */
  hasGrid?: boolean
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
 * <GridBox title="Cells">
 *   <pre>One glyph per cell</pre>
 * </GridBox>
 * <GridBox
 *   title="Save"
 *   toolbar={
 *     <Checkbox isChecked={isCodeShown} onChange={setIsCodeShown}>
 *       Code
 *     </Checkbox>
 *   }>
 *   <Button>Save</Button>
 * </GridBox>
 */
const GridBox: FC<GridBoxProps> = ({
  children,
  className,
  title,
  defaultHasGrid = false,
  gridStyle = "lines",
  hasGrid: controlledHasGrid,
  toolbar,
}) => {
  const [hasOwnGrid, setHasOwnGrid] = useState(defaultHasGrid)
  const isControlled = controlledHasGrid !== undefined
  const hasGrid = controlledHasGrid ?? hasOwnGrid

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
            <Checkbox isChecked={hasGrid} onChange={setHasOwnGrid}>
              Grid
            </Checkbox>
          </>
        )
      }>
      <div
        className={cn(
          css["canvas"],
          hasGrid && css["canvas-grid"],
          hasGrid && css[`style-${gridStyle}`]
        )}>
        {children}
      </div>
    </Box>
  )
}

GridBox.displayName = "ASD14GridBox"

export { GridBox }
export type { GridBoxProps, GridStyle }
