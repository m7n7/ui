import type { CodeLanguage } from "@asd14/ui"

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

/**
 * Whether a language's name, eg. the word after a Markdown fence, is one a
 * CodeBlock colors
 *
 * @example
 * isCodeLanguage("tsx")
 * // => true
 *
 * isCodeLanguage("python")
 * // => false
 */
const isCodeLanguage = (value: string): value is CodeLanguage =>
  Object.hasOwn(IS_CODE_LANGUAGE, value)

export { isCodeLanguage }
