import {
  AlertIcon,
  ArrowDownIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  Button,
  Callout,
  CheckIcon,
  Checkbox,
  CheckboxIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronUpIcon,
  CircleIcon,
  CopyIcon,
  DashIcon,
  DeviceDesktopIcon,
  DotFillIcon,
  EyeClosedIcon,
  EyeIcon,
  FileDirectoryIcon,
  FileIcon,
  GearIcon,
  GridBlock,
  Heading,
  HomeFillIcon,
  HomeIcon,
  InfoIcon,
  KebabHorizontalIcon,
  LightBulbIcon,
  LinkExternalIcon,
  MarkGithubIcon,
  MoonIcon,
  PlusIcon,
  QuestionIcon,
  Radio,
  RadioGroup,
  ReportIcon,
  SearchIcon,
  SquareIcon,
  StopIcon,
  SunIcon,
  TriangleDownIcon,
  TriangleLeftIcon,
  TriangleRightIcon,
  Table,
  TriangleUpIcon,
  XIcon,
} from "@asd14/ui"
import { icons } from "@asd14/ui/icons"
import { Example } from "@self/features/example/index.tsx"
import { useSettings } from "@self/features/settings/index.ts"
import { InlineCode } from "@self/ui/inline-code/index.tsx"
import { PageHeader } from "@self/ui/page-header/index.tsx"
import type { FC, ReactNode } from "react"

import css from "./index.module.css"
import { META } from "./meta.ts"

type GlyphSource = {
  what: string
  glyphs: ReactNode
  font: string
  why: string
}

// Each drawing glyph of the kit, the font that draws it, and the measure
// that picked the font, in pixels of the 8×16 cell
const GLYPH_SOURCES: readonly GlyphSource[] = [
  {
    what: "Text",
    glyphs: "Aa 01 [ ] ( )",
    font: "The text font",
    why: "JetBrains Mono, Fira Code or Monaspace Neon, picked in Settings",
  },
  {
    what: "Box drawing",
    glyphs: "─ │ ┌ ┼ ═ ║ ╔ ╬ ┈",
    font: "Cell Lines",
    why: "1px on the CSS lines. The text fonts smear `│` over 2 pixels and draw it up to 4px past the row",
  },
  {
    what: "Block elements",
    glyphs: "▀ ▄ █ ░ ▒ ▓",
    font: "Cell Lines",
    why: "Halves of 8 rows, shades in full pixels",
  },
  {
    what: "Triangles, arrows",
    glyphs: "▲ ▶ ▼ ◀ ← ↑ → ↓",
    font: "Cell Lines",
    why: "Full pixels, the tips on the CSS lines",
  },
  {
    what: "Shapes",
    glyphs: "◆ ◊ ○ • ♥",
    font: "Cell Lines",
    why: "Full pixels, the text fonts smear them",
  },
  {
    what: "Square",
    glyphs: "■",
    font: "The text font",
    why: "Gohu's is 4×6. The Checkbox mark draws its own 4×5, in SVG",
  },
  {
    what: "Dots, chevrons, minus",
    glyphs: "· … › ❯ −",
    font: "The text font",
    why: "Gohu's sit off center, and it lacks `❯`",
  },
  {
    what: "Checkbox mark",
    glyphs: <Checkbox defaultIsChecked={true}>Checked</Checkbox>,
    font: "SVG, Gohu's pixels",
    why: "Gohu's `[` `]` on rows 2 to 12 and a 4×5 `■` on rows 5 to 9, all centered on pixel 7.5. The text fonts center `[` `]` on 7.6 to 9.5, so the mark moved with the font",
  },
  {
    what: "Radio mark",
    // One option, picked, so `onChange` has nothing to change
    glyphs: (
      <RadioGroup label="Radio" value="picked" onChange={() => undefined}>
        <Radio value="picked">Picked</Radio>
      </RadioGroup>
    ),
    font: "SVG, Gohu's pixels",
    why: "Gohu's `(` `)` on rows 2 to 13 and its 4×4 `•` on rows 6 to 9, all centered on pixel 8. The text fonts center `(` `)` on 7.9 to 9.6",
  },
  {
    what: "Icon components",
    glyphs: <CheckIcon />,
    font: "SVG, Octicons 19.42.0",
    why: "16×16 paths, 2 columns by 1 row",
  },
  {
    what: "Code",
    glyphs: <code>│ const ─</code>,
    font: "The text font",
    why: "Cell Lines draws the lines, as in the UI",
  },
]

// The text fonts, for the line sample
const TEXT_FONTS = [
  ["jetbrains-mono", "JetBrains Mono"],
  ["fira-code", "Fira Code"],
  ["monaspace-neon", "Monaspace Neon"],
] as const

// The same sample in each text font, side by side, each in its own GridBlock
// titled with the font. Three blocks, so this component draws the section, not
// an `Example`, which draws one
const LineGlyphs: FC = () => {
  const [{ gridStyle }] = useSettings()
  const sample = [
    "┌─┬┐  ╔═╦╗  ╓─╥╖  ╒═╤╕",
    "│ ││  ║ ║║  ║ ║║  │ ││",
    "├─┼┤  ╠═╬╣  ╟─╫╢  ╞═╪╡",
    "└─┴┘  ╚═╩╝  ╙─╨╜  ╘═╧╛",
    "┌───────────────────┐",
    "│  ╔═══╗ Some Text  │▒",
    "│  ╚═╦═╝ in the box │▒",
    "╞═╤══╩══╤═══════════╡▒",
    "│ ├──┬──┤           │▒",
    "│ └──┴──┘           │▒",
    "└───────────────────┘▒",
    " ▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒▒",
  ].join("\n")

  return (
    <section className="grid gap-1">
      <Heading level={2}>Line glyphs</Heading>
      <p className="m-0">
        <InlineCode text="The single, double and mixed lines join across rows and columns, and the shadow `▒` fills its cells. Cell Lines draws them in each text font." />
      </p>
      <div className="grid grid-cols-3 gap-1">
        {TEXT_FONTS.map(([font, name]) => (
          <GridBlock key={font} title={name} gridStyle={gridStyle}>
            <div className={css["rows"]} data-asd14-code-font={font}>
              {sample}
            </div>
          </GridBlock>
        ))}
      </div>
    </section>
  )
}

// The glyph icons of `icons`, by group. `ascii` contains the plain characters
const GlyphIcons: FC = () => {
  const { ascii, ...groups } = icons

  return (
    <div className="flex flex-wrap items-start gap-2 font-mono">
      {Object.entries(groups).map(([name, group]) => (
        <dl key={name}>
          <dt className="font-bold">{name}</dt>
          {Object.entries(group).map(([key, icon]) => (
            <dd key={key}>
              <span aria-hidden="true">{icon}</span> {key}
            </dd>
          ))}
        </dl>
      ))}
    </div>
  )
}

const OCTICONS = [
  ["AlertIcon", AlertIcon],
  ["ArrowDownIcon", ArrowDownIcon],
  ["ArrowLeftIcon", ArrowLeftIcon],
  ["ArrowRightIcon", ArrowRightIcon],
  ["ArrowUpIcon", ArrowUpIcon],
  ["CheckIcon", CheckIcon],
  ["CheckboxIcon", CheckboxIcon],
  ["ChevronDownIcon", ChevronDownIcon],
  ["ChevronLeftIcon", ChevronLeftIcon],
  ["ChevronRightIcon", ChevronRightIcon],
  ["ChevronUpIcon", ChevronUpIcon],
  ["CircleIcon", CircleIcon],
  ["CopyIcon", CopyIcon],
  ["DashIcon", DashIcon],
  ["DeviceDesktopIcon", DeviceDesktopIcon],
  ["DotFillIcon", DotFillIcon],
  ["EyeClosedIcon", EyeClosedIcon],
  ["EyeIcon", EyeIcon],
  ["FileDirectoryIcon", FileDirectoryIcon],
  ["FileIcon", FileIcon],
  ["GearIcon", GearIcon],
  ["HomeFillIcon", HomeFillIcon],
  ["HomeIcon", HomeIcon],
  ["InfoIcon", InfoIcon],
  ["KebabHorizontalIcon", KebabHorizontalIcon],
  ["LightBulbIcon", LightBulbIcon],
  ["LinkExternalIcon", LinkExternalIcon],
  ["MarkGithubIcon", MarkGithubIcon],
  ["MoonIcon", MoonIcon],
  ["PlusIcon", PlusIcon],
  ["QuestionIcon", QuestionIcon],
  ["ReportIcon", ReportIcon],
  ["SearchIcon", SearchIcon],
  ["SquareIcon", SquareIcon],
  ["StopIcon", StopIcon],
  ["SunIcon", SunIcon],
  ["TriangleDownIcon", TriangleDownIcon],
  ["TriangleLeftIcon", TriangleLeftIcon],
  ["TriangleRightIcon", TriangleRightIcon],
  ["TriangleUpIcon", TriangleUpIcon],
  ["XIcon", XIcon],
] as const

const IconsPage: FC = () => (
  <>
    <PageHeader title={META.title}>
      <InlineCode text="The kit draws with glyphs of two fonts and with SVG. The text font, JetBrains Mono, Fira Code or Monaspace Neon, draws the text. Cell Lines draws the lines, the blocks and the shapes. The Checkbox and Radio marks are SVG, drawn from the pixels of Gohu, so each mark sits on the same pixels in every text font. Cell Lines traces the bitmaps of Gohu, so a 1px line lands on 1 pixel: the text fonts smear it over 2 pixels and draw past the row. Each `*Icon` component, eg. `CheckIcon`, draws one Octicon as an inline SVG on the 16px grid, 2 columns by 1 row, in the color of its text. `Icon` draws any 16×16 path." />
    </PageHeader>
    <Example
      title="Where the glyphs come from"
      description="Each drawing glyph, the font that draws it, and why. The pixels are of the 8×16 cell."
      code={`
<p>┌─┬┐ ▀▄█ ▲▶ ◆○</p>
<Checkbox defaultIsChecked={true}>Checked</Checkbox>
<CheckIcon />
`}>
      <Table>
        <thead>
          <tr>
            <th>What</th>
            <th>Glyphs</th>
            <th>Font</th>
            <th>Why</th>
          </tr>
        </thead>
        <tbody>
          {GLYPH_SOURCES.map(({ what, glyphs, font, why }) => (
            <tr key={what}>
              <td>{what}</td>
              <td>{glyphs}</td>
              <td>
                <InlineCode text={font} />
              </td>
              <td>
                <InlineCode text={why} />
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Example>
    <LineGlyphs />
    <Example
      title="Glyph icons"
      description="The glyphs of `icons`, by group. Each takes one cell, so the keys of a group line up."
      code={`
import { icons } from "@asd14/ui/icons"

<span aria-hidden="true">{icons.navigation.triangleRight}</span>
<span aria-hidden="true">{icons.lines.cornerTopLeft}</span>
<span aria-hidden="true">{icons.shapes.diamond}</span>
`}>
      <GlyphIcons />
    </Example>
    {/* The icon is decorative: the visible name beside it already names it,
        so a `label` would make a screen reader say the name twice */}
    <Example
      title="Octicons"
      description="Every Octicon component, with the name to import."
      code={`
import { CheckIcon, CopyIcon, SearchIcon } from "@asd14/ui"

<CheckIcon /> CheckIcon
<CopyIcon /> CopyIcon
<SearchIcon /> SearchIcon
`}>
      <ul className={css["grid"]}>
        {OCTICONS.map(([name, Icon]) => (
          <li key={name} className={css["cell"]}>
            <Icon /> {name}
          </li>
        ))}
      </ul>
    </Example>
    <Example
      title="With a label"
      description="The three icons alone."
      code={`
<InfoIcon label="Info" />
<CheckIcon label="Check" />
<AlertIcon label="Alert" />
`}>
      <div className="flex items-center gap-2 font-mono">
        <InfoIcon label="Info" />
        <CheckIcon label="Check" />
        <AlertIcon label="Alert" />
      </div>
    </Example>
    <Example
      title="In a button"
      code={`
<Button>
  <CheckIcon /> Save
</Button>
`}>
      <Button>
        <CheckIcon /> Save
      </Button>
    </Example>
    <Example
      title="In text"
      code={`
<p>
  The build passed <CheckIcon label="passed" /> with one warning{" "}
  <AlertIcon label="warning" /> in the log.
</p>
`}>
      <p className="font-mono">
        The build passed <CheckIcon label="passed" /> with one warning{" "}
        <AlertIcon label="warning" /> in the log.
      </p>
    </Example>
    <Example
      title="In a callout"
      code={`
<Callout variant="warning" title="Disk almost full">
  The callout draws the icon of its variant.
</Callout>
`}>
      <Callout variant="warning" title="Disk almost full">
        The callout draws the icon of its variant.
      </Callout>
    </Example>
  </>
)

export { IconsPage }
