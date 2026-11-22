import { useEffect, useState } from "react"
import type { FC } from "react"
import { parse } from "sugar-high/core"
import type { ParseOptions } from "sugar-high/core"
import * as cssLanguage from "sugar-high/lang/css"
import * as diffLanguage from "sugar-high/lang/diff"
import * as jsonLanguage from "sugar-high/lang/json"
import * as shellLanguage from "sugar-high/lang/shell"
import * as typescriptLanguage from "sugar-high/lang/typescript"

import css from "./code-block.module.css"
import { cn } from "../../utils/cn.js"
import { Box } from "../box/box.js"
import { CheckIcon } from "../icon/check-icon.js"
import { CopyIcon } from "../icon/copy-icon.js"
import { Tag } from "../tag/tag.js"

type CodeLanguage = "tsx" | "ts" | "jsx" | "js" | "css" | "json" | "sh" | "diff"

// The TypeScript config also reads JavaScript, JSX and TSX
const PARSE_OPTIONS_BY_LANGUAGE: Record<CodeLanguage, ParseOptions> = {
  tsx: typescriptLanguage,
  ts: typescriptLanguage,
  jsx: typescriptLanguage,
  js: typescriptLanguage,
  css: cssLanguage,
  json: jsonLanguage,
  sh: shellLanguage,
  diff: diffLanguage,
}

const COPIED_DURATION_MS = 2000

type CodeBlockProps = {
  /** The code, shown as written */
  children: string
  className?: string
  /**
   * Language of the code, for its colors and its label
   *
   * @default "tsx"
   */
  language?: CodeLanguage
  /** File name in the title row, after the language, eg. "button.tsx" */
  title?: string
}

/**
 * Block of code with its colors, its language, and a button that copies it.
 * It is a Box without a visible border, on a fill of its own, so it stands
 * apart from a Box around it. Each token type takes a hue, which a theme
 * can change with its `--asd14-code-*` token, eg. `--asd14-code-keyword`.
 *
 * The copy button sits at the top right of the code, as a copy icon in the
 * accent color, named "Copy". On hover and focus, its colors flip: the
 * accent fills it. A copy turns it into a green check, named "Copied", for 2
 * seconds. The code scrolls left of the button, never under it.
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
}) => {
  const [isCopied, setIsCopied] = useState(false)
  const { lines } = parse(children, PARSE_OPTIONS_BY_LANGUAGE[language])

  useEffect(() => {
    if (!isCopied) {
      return
    }

    const timeout = setTimeout(() => {
      setIsCopied(false)
    }, COPIED_DURATION_MS)

    return () => {
      clearTimeout(timeout)
    }
  }, [isCopied])

  const handleCopy = async () => {
    await navigator.clipboard.writeText(children)
    setIsCopied(true)
  }

  return (
    <Box
      className={cn(css["base"], className)}
      title={
        <>
          <Tag>{language}</Tag>
          {title && <span className={css["file-name"]}>{title}</span>}
        </>
      }>
      <div className={css["surface"]}>
        <pre className={css["code"]}>
          <code>
            {lines.map(line => (
              <span key={line.index}>
                {line.tokens.map((token, index) => (
                  <span key={index} className={css[token.type]}>
                    {token.value}
                  </span>
                ))}
                {line.index < lines.length - 1 && "\n"}
              </span>
            ))}
          </code>
        </pre>
        <button
          className={cn(css["copy"], isCopied && css["is-copied"])}
          type="button"
          onClick={() => {
            void handleCopy()
          }}>
          {isCopied ? <CheckIcon label="Copied" /> : <CopyIcon label="Copy" />}
        </button>
      </div>
    </Box>
  )
}

CodeBlock.displayName = "ASD14CodeBlock"

export { CodeBlock }
export type { CodeBlockProps, CodeLanguage }
