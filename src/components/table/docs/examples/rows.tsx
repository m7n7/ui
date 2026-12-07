import { Table } from "@mtnt/ui"
import type { FC } from "react"

const Rows: FC = () => (
  <Table>
    <thead>
      <tr>
        <th>Token</th>
        <th>Size</th>
        <th>Fits</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>--mtnt-unit-column</td>
        <td className="text-right">8px</td>
        <td>one glyph</td>
      </tr>
      <tr>
        <td>--mtnt-unit-row</td>
        <td className="text-right">16px</td>
        <td>one line</td>
      </tr>
    </tbody>
  </Table>
)

export { Rows }
