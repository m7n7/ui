/* eslint-disable react/forbid-dom-props --
   Each Box takes its cells as custom properties */

import { Box } from "@asd14/ui"
import type { CSSProperties, FC } from "react"

import css from "./index.module.css"

// The figure's cells: its size, then the place and size of each Box. A legend
// Box draws its line half a cell inside its edges, so a frame whose line runs
// around a part takes the part's cells and half a cell more on each side.
// The frames sit apart, so each part shows on its own
const SIZE = { columns: 44, rows: 14 }

const BOX = { column: 2, row: 2, columns: 40, rows: 11 }

const FRAMES = [
  { key: "header", column: 0, row: 0, columns: 44, rows: 5 },
  { key: "title", column: 3, row: 1, columns: 9, rows: 3 },
  { key: "toolbar", column: 31, row: 1, columns: 10, rows: 3 },
  { key: "body", column: 0, row: 5, columns: 44, rows: 6 },
  { key: "footer", column: 0, row: 11, columns: 44, rows: 3 },
]

type Cells = { column: number; row: number; columns: number; rows: number }

/**
 * Set the custom properties a Box takes its place and size from, in cells.
 *
 * @example
 * toCellStyle({ column: 2, row: 2, columns: 40, rows: 11 }) // => { "--anatomy-x": 2, … }
 */
const toCellStyle = ({ column, row, columns, rows }: Cells): CSSProperties =>
  ({
    "--anatomy-x": column,
    "--anatomy-y": row,
    "--anatomy-width": columns,
    "--anatomy-height": rows,
  }) as CSSProperties

/**
 * Draw a Box pulled apart, with 6 Boxes: the Box, then a dotted Box around
 * each part `classNames` reaches, named by its key.
 *
 * @example
 * <Anatomy />
 */
const Anatomy: FC = () => (
  <figure
    className={css["base"]}
    style={
      {
        "--anatomy-width": SIZE.columns,
        "--anatomy-height": SIZE.rows,
      } as CSSProperties
    }
    aria-label="The parts of a Box, each in a frame">
    <div className={css["place"]} style={toCellStyle(BOX)}>
      <Box
        className={css["box"]}
        classNames={{
          header: css["box-header"],
          body: css["box-body"],
          footer: css["box-footer"],
        }}
        title="Log"
        titleVariant="legend"
        toolbar={<span>Copy</span>}
        footer={<span>Open the log</span>}>
        <p>
          Read the config
          <br />
          Resolve 42 packages
        </p>
      </Box>
    </div>
    {FRAMES.map(({ key, ...cells }) => (
      <div key={key} className={css["place"]} style={toCellStyle(cells)}>
        <Box
          className={css["frame"]}
          classNames={{ title: css["key"] }}
          title={key}
          titleVariant="legend-center"
          tone="info">
          {undefined}
        </Box>
      </div>
    ))}
  </figure>
)

export { Anatomy }
