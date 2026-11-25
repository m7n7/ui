import { CodeBlock } from "@asd14/ui"
import type { CodeLanguage } from "@asd14/ui"
import { isValidElement } from "react"
import type { FC, ReactElement, ReactNode } from "react"

/** The `code` element MDX renders inside the `pre` of a fenced block */
type FencedCode = ReactElement<{
  /** The language after the fence, eg. `language-css` */
  className?: string
  /** The meta after the language, eg. `title="media.css"` */
  title?: string
  /** The code, with the newline MDX adds at its end */
  children: string
}>

// A record, not a list, so a language the kit adds fails the typecheck here
const IS_CODE_LANGUAGE: Record<CodeLanguage, true> = {
  tsx: true,
  ts: true,
  jsx: true,
  js: true,
  css: true,
  json: true,
  sh: true,
  diff: true,
}

const isCodeLanguage = (value: string): value is CodeLanguage =>
  Object.hasOwn(IS_CODE_LANGUAGE, value)

const isFencedCode = (value: unknown): value is FencedCode =>
  isValidElement(value) &&
  value.type === "code" &&
  typeof value.props === "object" &&
  value.props !== null &&
  "children" in value.props &&
  typeof value.props.children === "string"

/**
 * Render a fenced block of Markdown as a CodeBlock, with the language after
 * the fence and the `title` of its meta. A block in another language stays a
 * plain `pre`.
 *
 * @example
 * ```css title="media.css"
 * @custom-media --asd14-md-up (width >= 768px);
 * ```
 */
const MarkdownCodeBlock: FC<{ children?: ReactNode }> = ({ children }) => {
  if (!isFencedCode(children)) {
    return <pre>{children}</pre>
  }

  const { className = "", title, children: code } = children.props
  const language = className.replace(/^language-/, "")

  if (!isCodeLanguage(language)) {
    return <pre>{children}</pre>
  }

  return (
    <CodeBlock language={language} title={title}>
      {code.trimEnd()}
    </CodeBlock>
  )
}

export { MarkdownCodeBlock }
