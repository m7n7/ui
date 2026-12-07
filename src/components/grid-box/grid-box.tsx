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
  /** Classes on the root element, eg. a utility like `stack-2` */
  className?: string
  /**
   * Short label in the title row, eg. "Cells". Leave it out where a heading
   * above already names the block
   */
  title?: string
  /** Whether the box draws the grid */
  hasGrid: boolean
  /**
   * GridBox calls it with the new state when the user checks or unchecks the
   * "Grid" checkbox. With it, GridBox draws that checkbox in its toolbar.
   * Leave it out where the parent places its own, eg. in a `Tabs` toolbar
   */
  onChange?: (hasGrid: boolean) => void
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
 * Box that draws the cells over its content, as lines or as a chessboard, so
 * a glyph or a box shows whether it sits on the grid. With `onChange`, a
 * "Grid" checkbox in its toolbar shows and hides them.
 *
 * @example
 * <GridBox title="Cells" hasGrid={hasGrid} onChange={setHasGrid}>
 *   <pre>One glyph per cell</pre>
 * </GridBox>
 * <GridBox
 *   title="Save"
 *   hasGrid={hasGrid}
 *   onChange={setHasGrid}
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
  hasGrid,
  onChange,
  gridStyle = "lines",
  toolbar,
}) => (
  <Box
    className={cn(css["base"], className)}
    title={title}
    toolbar={
      onChange === undefined ? (
        toolbar
      ) : (
        <>
          {toolbar}
          <Checkbox isChecked={hasGrid} onChange={onChange}>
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

GridBox.displayName = "ASD14GridBox"

export { GridBox }
export type { GridBoxProps, GridStyle }
