import { Fragment, useCallback } from "react"
import type { FC } from "react"

import css from "./code-block.module.css"
import { CODE_BLOCK_LABELS } from "./labels.js"
import type { CodeBlockLabels } from "./labels.js"
import { toHighlights } from "./utils/highlights.js"
import { cn } from "../../utils/cn.js"
import { parseCode, toTokenSpans } from "../../utils/syntax.js"
import type { CodeLanguage } from "../../utils/syntax.js"
import { Box } from "../box/box.js"
import { Button } from "../button/button.js"
import { CopyButton } from "../copy-button/copy-button.js"
import { Fade } from "../fade/fade.js"
import { PowerlineSegment } from "../powerline/powerline-segment.js"
import { Powerline } from "../powerline/powerline.js"

// How each language writes a comment, for the title shown as the first line.
// JSON has none: `//` is JSONC's, as `tsconfig.json` uses. A diff tool skips
// a line before the first `---`
const COMMENT_BY_LANGUAGE: Record<CodeLanguage, [string, string]> = {
  tsx: ["// ", ""],
  ts: ["// ", ""],
  jsx: ["// ", ""],
  js: ["// ", ""],
  css: ["/* ", " */"],
  json: ["// ", ""],
  sh: ["# ", ""],
  diff: ["# ", ""],
}

type CodeBlockWhole = {
  maxLines?: never
  isExpanded?: never
  onChange?: never
}

type CodeBlockCut = {
  /**
   * The lines the block shows until the user expands it. A Fade covers the
   * last of them, with a button that shows the rest. The title comment counts
   * as a line. Leave it out, with `isExpanded` and `onChange`, to show every
   * line
   */
  maxLines: number
  /** Whether the block shows every line, past `maxLines` */
  isExpanded: boolean
  /** CodeBlock calls it with `true` when the user expands the block */
  onChange: (isExpanded: boolean) => void
}

type CodeBlockProps = (CodeBlockWhole | CodeBlockCut) & {
  /**
   * The code, shown as written. A line that ends in `// [!code highlight]`,
   * `/* [!code highlight] *\/` or `{/* [!code highlight] *\/}` shows
   * highlighted, without the mark. A mark alone on its line highlights the
   * line below, and `:N`, eg. `// [!code highlight:3]`, makes it N lines
   */
  children: string
  /** Classes on the root element, eg. a utility like `stack-2` */
  className?: string
  /**
   * Language of the code, for its colors and its label
   *
   * @default "tsx"
   */
  language?: CodeLanguage
  /**
   * File name in the title row, after the language, eg. "button.tsx". Without
   * the title row, a comment above the code
   */
  title?: string
  /**
   * Whether the block draws its title row: the language, then `title`.
   * Without it, `title` shows as a comment above the code, in the language's
   * syntax, eg. `// button.tsx`. Copy copies the code without it
   *
   * @default true
   */
  hasTitleRow?: boolean
  /**
   * Whether each line of the code shows its number, from 1, in a column on
   * its left. A select or a copy takes the code without the numbers
   *
   * @default false
   */
  hasLineNumbers?: boolean
  /**
   * The strings CodeBlock renders. Useful for i18n and screen readers. A key
   * left out uses its English default, from `CODE_BLOCK_LABELS`
   */
  labels?: Partial<CodeBlockLabels>
}

/**
 * Block of code with its colors, its language, and a button that copies it.
 * It is a Box without a visible border, on the fill of a Box and of a tab's
 * content, at any depth. Its title row is a Powerline: the language,
 * then the `title` in the accent color. Each token type takes a syntax role,
 * which a theme can change, eg. `--asd14-syntax-keyword`.
 *
 * A CopyButton sits at the top right of the code, over it, and takes no
 * columns of it. It shows while the pointer is over the block or the focus is
 * inside it, and always on a screen without hover.
 *
 * A line marked with `// [!code highlight]`, Shiki's notation, shows on a
 * fill of its own. A mark alone on its line highlights the line below, as in
 * Shiki's `v3` matching. The block shows and copies the code without the
 * marks.
 *
 * @example
 * <CodeBlock language="tsx" title="save.tsx">
 *   {`<Button>Save</Button>`}
 * </CodeBlock>
 */
const CodeBlock: FC<CodeBlockProps> = ({
  children,
  className,
  language = "tsx",
  title,
  hasTitleRow = true,
  hasLineNumbers = false,
  maxLines,
  isExpanded,
  onChange,
  labels,
}) => {
  const {
    copy: copyLabel,
    copied,
    expand,
  } = { ...CODE_BLOCK_LABELS, ...labels }
  const { code, highlightedLines } = toHighlights(children)
  const lines = parseCode(code, language)
  const [commentStart, commentEnd] = COMMENT_BY_LANGUAGE[language]
  const titleComment =
    !hasTitleRow && title ? `${commentStart}${title}${commentEnd}` : undefined

  const rowCount = lines.length + (titleComment === undefined ? 0 : 1)
  const hiddenCount =
    maxLines === undefined || isExpanded ? 0 : Math.max(rowCount - maxLines, 0)

  const handleExpand = useCallback(() => {
    onChange?.(true)
  }, [onChange])

  // The number column: the widest number, then one column of space
  const numberWidth = String(lines.length).length
  const toGutter = (number: number | undefined) =>
    hasLineNumbers ? (
      <span className={css["line-number"]} aria-hidden="true">
        {(number === undefined ? "" : String(number)).padStart(
          numberWidth
        )}{" "}
      </span>
    ) : undefined

  return (
    <Box
      className={cn(css["base"], className)}
      title={
        hasTitleRow ? (
          <Powerline hasTrail={true}>
            <PowerlineSegment>{language}</PowerlineSegment>
            {title && (
              <PowerlineSegment tone="accent">{title}</PowerlineSegment>
            )}
          </Powerline>
        ) : undefined
      }>
      <div className={css["surface"]}>
        <pre
          className={cn(css["code"], hiddenCount > 0 && css["is-cut"])}
          // eslint-disable-next-line react/forbid-dom-props -- the cut takes `maxLines`, known at render
          style={
            hiddenCount > 0
              ? {
                  maxHeight: `calc(${String(maxLines)} * var(--asd14-unit-row))`,
                }
              : undefined
          }>
          <code>
            {titleComment === undefined ? undefined : (
              <>
                <span>
                  {toGutter(undefined)}
                  {toTokenSpans([{ type: "comment", value: titleComment }])}
                </span>
                {"\n"}
              </>
            )}
            {lines.map(line => (
              <Fragment key={line.index}>
                <span
                  className={cn(
                    highlightedLines.includes(line.index + 1) &&
                      css["is-highlighted"]
                  )}>
                  {toGutter(line.index + 1)}
                  {toTokenSpans(line.tokens)}
                </span>
                {line.index < lines.length - 1 && "\n"}
              </Fragment>
            ))}
          </code>
        </pre>
        <CopyButton
          className={css["copy"]}
          text={code}
          labels={{ copy: copyLabel, copied }}
        />
        {hiddenCount > 0 && (
          <Fade>
            <Button
              variant="ghost"
              aria-expanded={false}
              onClick={handleExpand}>
              {expand(hiddenCount)}
            </Button>
          </Fade>
        )}
      </div>
    </Box>
  )
}

CodeBlock.displayName = "ASD14CodeBlock"

export { CodeBlock }
export type { CodeBlockProps, CodeLanguage }
