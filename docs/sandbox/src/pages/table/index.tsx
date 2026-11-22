import { Table } from "@asd14/ui"
import { icons } from "@asd14/ui/icons"
import { Example } from "@self/features/example/index.tsx"
import { ComponentTokens } from "@self/ui/component-tokens/index.tsx"
import { InlineCode } from "@self/ui/inline-code/index.tsx"
import { PageHeader } from "@self/ui/page-header/index.tsx"
import { findCommentSummary } from "@self/utils/source.ts"
import type { FC } from "react"

import css from "./index.module.css"
import { META } from "./meta.ts"
import tableCss from "../../../../../src/ui/table/table.module.css?raw"
import tableSource from "../../../../../src/ui/table/table.tsx?raw"

const TABLE_SUMMARY = findCommentSummary(tableSource, "Table")

const TablePage: FC = () => (
  <>
    <PageHeader title={META.title}>
      <InlineCode text={TABLE_SUMMARY} />
    </PageHeader>
    <ComponentTokens modules={[tableCss]} />
    <Example
      title="Rows"
      description="Each cell is whole cells: the text, one blank column on each side, and one column for the line."
      code={`
<Table>
  <thead>
    <tr>
      <th>Token</th>
      <th>Size</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>--asd14-unit-column</td>
      <td className="text-right">8px</td>
    </tr>
  </tbody>
</Table>
`}>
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
    </Example>
    <Example
      title="Spans"
      description="`rowSpan` and `colSpan` join cells, and the lines go around them."
      code={`
<Table>
  <tbody>
    <tr>
      <td rowSpan={2}>JetBrains Mono</td>
      <th scope="row">Regular</th>
    </tr>
    <tr>
      <th scope="row">Bold</th>
    </tr>
    <tr>
      <td colSpan={2}>Cell Lines</td>
    </tr>
  </tbody>
</Table>
`}>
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
    </Example>
    {/* The head is in glyphs: 2 columns, 8 and 6 cells wide. The body is in
        CSS, and moves up one row onto the last row of the glyphs */}
    <Example
      title="Meets the box glyphs"
      description="The body of the table, in CSS, draws its top line over the `├────────┼──────┤` of the glyphs."
      code={`
<pre>{"┌────────┬──────┐\\n│ token  │ size │\\n├────────┼──────┤"}</pre>
{/* margin-top: calc(-1 * var(--asd14-unit-row)) */}
<Table className={css.body}>
  <tbody>
    <tr>
      <td>column</td>
      <td className="text-right">8px</td>
    </tr>
  </tbody>
</Table>
`}>
      <pre>
        {[
          icons.lines.cornerTopLeft +
            icons.lines.horizontal.repeat(8) +
            icons.lines.teeDown +
            icons.lines.horizontal.repeat(6) +
            icons.lines.cornerTopRight,
          [
            icons.lines.vertical,
            "token ",
            icons.lines.vertical,
            "size",
            icons.lines.vertical,
          ].join(" "),
          icons.lines.teeRight +
            icons.lines.horizontal.repeat(8) +
            icons.lines.cross +
            icons.lines.horizontal.repeat(6) +
            icons.lines.teeLeft,
        ].join("\n")}
      </pre>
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
    </Example>
  </>
)

export { TablePage }
