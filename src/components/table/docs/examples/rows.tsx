import { Table } from "@asd14/ui"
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
        <td>--asd14-unit-column</td>
        <td className="text-right">8px</td>
        <td>one glyph</td>
      </tr>
      <tr>
        <td>--asd14-unit-row</td>
        <td className="text-right">16px</td>
        <td>one line</td>
      </tr>
    </tbody>
  </Table>
)

export { Rows }
