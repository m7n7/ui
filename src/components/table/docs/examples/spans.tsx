import { Table } from "@asd14/ui"
import type { FC } from "react"

const Spans: FC = () => (
  <Table>
    <tbody>
      <tr>
        <td rowSpan={2}>JetBrains Mono</td>
        <th scope="row">Regular</th>
        <td>13.333px</td>
      </tr>
      <tr>
        <th scope="row">Bold</th>
        <td>13.333px</td>
      </tr>
      <tr>
        <td colSpan={2}>Cell Lines</td>
        <td>13.333px</td>
      </tr>
    </tbody>
  </Table>
)

export { Spans }
