import { Table } from "@asd14/ui"
import type { FC } from "react"

import css from "../index.module.css"
import { HEAD_GLYPHS } from "../utils/head-glyphs.ts"

const MeetsTheBoxGlyphs: FC = () => (
  <>
    <pre>{HEAD_GLYPHS}</pre>
    {/* margin-top: calc(-1 * var(--asd14-unit-row)) */}
    <Table className={css["body"]}>
      <tbody>
        <tr>
          <td>column</td>
          <td className="text-right">8px</td>
        </tr>
        <tr>
          <td>row</td>
          <td className="text-right">16px</td>
        </tr>
      </tbody>
    </Table>
  </>
)

export { MeetsTheBoxGlyphs }
