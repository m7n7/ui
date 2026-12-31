import { find } from "@asd14/m/array"

/*
 * Every source file of the kit, as text. A type a page lists can name a type
 * another file declares, eg. `IsoCamera` in `types.ts`, so the parser reads
 * that file through its import
 */
const SOURCE_MODULES: Record<string, string> = import.meta.glob(
  ["../../../../src/**/*.ts", "../../../../src/**/*.tsx"],
  { query: "?raw", import: "default", eager: true }
)

// The folder of this file, so the glob's relative keys resolve to `/src/…`
const BASE = "file:///docs/site/src/utils/"

const SOURCES_BY_PATH = new Map(
  Object.entries(SOURCE_MODULES).map(([key, text]) => [
    new URL(key, BASE).pathname,
    text,
  ])
)

const PATHS_BY_SOURCE = new Map(
  [...SOURCES_BY_PATH].map(([path, text]) => [text, path])
)

/**
 * Find the text of the kit's file an import points to, from the text of the
 * file that imports it. The kit imports a `.ts` or `.tsx` file by its `.js`
 * name. A package's import, eg. `"react"`, is out of reach.
 *
 * @example
 * findImportedSource(isoCameraSource, "../../types.js")
 * // => the text of src/features/isometric/types.ts
 */
const findImportedSource = (
  source: string,
  specifier: string
): string | undefined => {
  const path = PATHS_BY_SOURCE.get(source)

  if (path === undefined || !specifier.startsWith(".")) return undefined

  const target = new URL(specifier, `file://${path}`).pathname
  const found = find(
    candidate => SOURCES_BY_PATH.has(candidate),
    [target, target.replace(/\.js$/, ".ts"), target.replace(/\.js$/, ".tsx")]
  )

  return found === undefined ? undefined : SOURCES_BY_PATH.get(found)
}

export { findImportedSource }
