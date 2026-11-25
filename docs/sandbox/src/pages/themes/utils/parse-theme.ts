/** The suffixes of the 14 gray slots of a palette, eg. `dark0-hard` */
const PALETTE_GRAYS = ["0-hard", "0", "0-soft", "1", "2", "3", "4"] as const

/** The 7 hues of a palette, each in a light and a dark slot, eg. `light-red` */
const PALETTE_HUES = [
  "red",
  "green",
  "yellow",
  "blue",
  "purple",
  "aqua",
  "orange",
] as const

/** The scheme a block of a theme applies to */
type ThemeScheme = "both" | "dark" | "light"

type ThemeDeclaration = {
  /** The token, eg. `--asd14-color-accent` */
  name: string
  /** The value as written, eg. `var(--asd14-orange)` */
  value: string
  /** The comment above it, which may cover the tokens after it too */
  note: string | undefined
}

type ThemeBlock = {
  scheme: ThemeScheme
  declarations: ThemeDeclaration[]
}

type ParsedTheme = {
  /** The paragraphs of the comment at the top of the file */
  summary: string[]
  /** Each palette slot the theme fills, eg. `"dark0-hard" => "#1d2021"` */
  palette: Map<string, string>
  /** The other tokens the theme sets, by scheme, in the order of the file */
  overrides: ThemeBlock[]
}

const PALETTE_SLOT = new RegExp(
  `^--asd14-((?:dark|light)(?:${PALETTE_GRAYS.join("|")})|(?:dark|light)-(?:${PALETTE_HUES.join("|")}))$`
)

/** The text of a comment, without its markers and its leading `*` */
const formatComment = (comment: string): string[] =>
  comment
    .replace(/^\/\*+|\*+\/$/g, "")
    .split("\n")
    .map(line => line.replace(/^\s*\*?\s?/, "").trimEnd())

/** The paragraphs of a comment, each on one line */
const toParagraphs = (lines: string[]): string[] =>
  lines
    .join("\n")
    .split(/\n\s*\n/)
    .map(paragraph => paragraph.split("\n").join(" ").trim())
    .filter(paragraph => paragraph !== "")

/**
 * The declarations of a block, each with the comment above it. A comment covers
 * the declarations after it, until a blank line or the next comment.
 */
const findDeclarations = (body: string): ThemeDeclaration[] => {
  const declarations: ThemeDeclaration[] = []
  let note: string | undefined

  for (const match of body.matchAll(
    /(\/\*[\s\S]*?\*\/)|(--asd14-[\w-]+)\s*:\s*([^;]+);|\n[ \t]*\n/g
  )) {
    const [, comment, name, value] = match

    if (comment !== undefined) {
      note = formatComment(comment).join(" ").trim()
    } else if (name !== undefined && value !== undefined) {
      declarations.push({
        name,
        value: value.replace(/\s+/g, " ").trim(),
        note,
      })
    } else {
      note = undefined
    }
  }

  return declarations
}

/**
 * Parse a theme file into its summary, its palette and its other tokens. A
 * block without a color scheme applies to both schemes.
 *
 * @throws {Error} When the file has no `[data-asd14-theme]` block
 *
 * @example
 * parseTheme(
 *   `[data-asd14-theme="paper"] { --asd14-dark0: #000; --asd14-color-accent: red; }`
 * )
 * // => {
 * //   summary: [],
 * //   palette: Map { "dark0" => "#000" },
 * //   overrides: [{ scheme: "both", declarations: [{ name: "--asd14-color-accent", value: "red", note: undefined }] }],
 * // }
 */
const parseTheme = (css: string): ParsedTheme => {
  const header = /^\s*(\/\*[\s\S]*?\*\/)/.exec(css)?.[1]
  const blocks = [
    ...css.matchAll(
      /\[data-asd14-theme="[^"]+"\](?:\[data-asd14-color-scheme="(dark|light)"\])?\s*\{([^}]*)\}/g
    ),
  ]

  if (blocks.length === 0) {
    throw new Error("A theme file needs a [data-asd14-theme] block")
  }

  const palette = new Map<string, string>()
  const overrides: ThemeBlock[] = []

  for (const [, scheme, body = ""] of blocks) {
    const declarations: ThemeDeclaration[] = []

    for (const declaration of findDeclarations(body)) {
      const slot = PALETTE_SLOT.exec(declaration.name)?.[1]

      if (slot === undefined) {
        declarations.push(declaration)
      } else {
        palette.set(slot, declaration.value)
      }
    }

    if (declarations.length !== 0) {
      overrides.push({
        scheme: scheme === "dark" || scheme === "light" ? scheme : "both",
        declarations,
      })
    }
  }

  return {
    summary: header ? toParagraphs(formatComment(header)) : [],
    palette,
    overrides,
  }
}

export { PALETTE_GRAYS, PALETTE_HUES, parseTheme }
export type { ParsedTheme, ThemeBlock, ThemeDeclaration, ThemeScheme }
