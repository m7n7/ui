import { IsoStack } from "@asd14/ui"
import type { IsoLevel, IsoLink } from "@asd14/ui"
import { Example } from "@self/features/example/index.tsx"
import type { FC } from "react"

const LEVELS: IsoLevel[] = [
  {
    id: "top",
    panes: [
      {
        id: "left",
        label: "Left",
        columns: 3,
        rows: 3,
        tone: "info",
        cells: [{ id: "a", column: 1, row: 1, label: "Left cell" }],
      },
      {
        id: "right",
        label: "Right",
        columns: 3,
        rows: 3,
        tone: "important",
        cells: [{ id: "a", column: 1, row: 1, label: "Right cell" }],
      },
    ],
  },
  {
    id: "bottom",
    panes: [
      {
        id: "base",
        label: "Base",
        columns: 5,
        rows: 4,
        tone: "success",
        cells: [
          { id: "a", column: 1, row: 1, label: "First" },
          { id: "b", column: 3, row: 2, label: "Second" },
        ],
      },
    ],
  },
]

const LINKS: IsoLink[] = [
  { from: "left/a", to: "base/a", variant: "dashed" },
  { from: "right/a", to: "base/b", variant: "dashed" },
]

const SideBySideExample: FC = () => (
  <Example
    title="Side-by-side panes"
    description="A level with 2 panes, above a level with 1, linked by cells."
    code={`
<IsoStack
  aria-label="Two panes over one"
  levels={[
    {
      id: "top",
      panes: [
        {
          id: "left",
          label: "Left",
          columns: 3,
          rows: 3,
          cells: [{ id: "a", column: 1, row: 1, label: "Left cell" }],
        },
        {
          id: "right",
          label: "Right",
          columns: 3,
          rows: 3,
          cells: [{ id: "a", column: 1, row: 1, label: "Right cell" }],
        },
      ],
    },
    {
      id: "bottom",
      panes: [
        {
          id: "base",
          label: "Base",
          columns: 5,
          rows: 4,
          cells: [
            { id: "a", column: 1, row: 1, label: "First" },
            { id: "b", column: 3, row: 2, label: "Second" },
          ],
        },
      ],
    },
  ]}
  links={[
    { from: "left/a", to: "base/a", variant: "dashed" },
    { from: "right/a", to: "base/b", variant: "dashed" },
  ]}
/>
`}>
    <IsoStack aria-label="Two panes over one" levels={LEVELS} links={LINKS} />
  </Example>
)

export { SideBySideExample }
