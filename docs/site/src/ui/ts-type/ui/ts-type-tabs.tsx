import { Box, Tabs } from "@asd14/ui"
import { useLocationHash } from "@asd14/ui/hooks"
import { JSDocSummary } from "@self/ui/jsdoc/index.ts"
import { findCommentSummary } from "@self/utils/jsdoc-parse.ts"
import { findCommentLines } from "@self/utils/ts-parse.ts"
import { useEffect, useState } from "react"
import type { FC } from "react"

import { TSTypeList } from "./ts-type-list.tsx"
import { toTreeIds } from "../utils/member-tree.ts"
import { getTypeTree } from "../utils/type-tree.ts"

type TypeTab = string | { name: string; source: string }

type TSTypeTabsProps = {
  /** The text of a source file, from a `?raw` import */
  source: string
  /**
   * The types to list, one per tab: a name the source declares, eg.
   * `CheckboxProps`, or a name and the text of another file that declares it,
   * eg. `{ name: "FieldGroupProps", source: fieldGroupSource }`
   */
  names: readonly [TypeTab, ...TypeTab[]]
  /**
   * How many levels of named types each list nests under its members
   *
   * @default 1
   */
  depth?: number
}

/**
 * The members of several types, one TSTypeList per tab, eg. the props of
 * Checkbox and of CheckboxGroup. Each tab shows the summary of its type's
 * JSDoc above the list, eg. the components that take it. A link to a line of
 * a list selects its tab.
 *
 * @example
 * import checkboxSource from "../checkbox.tsx?raw"
 *
 * <TSTypeTabs source={checkboxSource} names={["CheckboxProps", "CheckboxGroupProps"]} />
 *
 * @see {@link TSTypeList} for the list of one type
 * @see {@link TSTypeLinks} for the links to some of a type's members
 */
const TSTypeTabs: FC<TSTypeTabsProps> = ({
  source: pageSource,
  names,
  depth = 1,
}) => {
  const types = names.map(type =>
    typeof type === "string" ? { name: type, source: pageSource } : type
  )
  const hash = useLocationHash()
  const lineId = decodeURIComponent(hash.slice(1))
  const linkedName = types.find(({ name, source }) =>
    toTreeIds(getTypeTree(source, name, { depth })).includes(lineId)
  )?.name
  const [value, setValue] = useState(linkedName ?? types[0]?.name ?? "")
  const [seenHash, setSeenHash] = useState(hash)

  // A link to a line of another tab selects that tab
  if (hash !== seenHash) {
    setSeenHash(hash)
    if (linkedName !== undefined) setValue(linkedName)
  }

  // A tab mounts its list only while selected, so the browser found no line
  // to scroll to. Scroll to it once the tab shows it
  useEffect(() => {
    if (linkedName === undefined) return

    const line = document.getElementById(lineId)
    const top = line?.getBoundingClientRect().top ?? 0
    if (line !== null && (top < 0 || top > window.innerHeight)) {
      line.scrollIntoView({ block: "center" })
    }
  }, [linkedName, lineId])

  return (
    <Tabs
      // The fill of an Example's tabs, so the page's tabbed blocks look alike
      variant="bar"
      aria-label="Types"
      value={value}
      onChange={setValue}
      tabs={types.map(({ name, source }) => ({
        value: name,
        label: name,
        // A Box, as an Example's panel, for the same fill
        content: (
          <Box>
            {findCommentSummary(findCommentLines(source, name)) ===
            "" ? undefined : (
              <p>
                <JSDocSummary source={source} name={name} />
              </p>
            )}
            <TSTypeList source={source} name={name} depth={depth} />
          </Box>
        ),
      }))}
    />
  )
}

export { TSTypeTabs }
export type { TSTypeTabsProps }
