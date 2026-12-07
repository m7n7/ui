import { CodeBlock } from "@asd14/ui"
import { getContract } from "@self/utils/ts-parse.ts"
import type { FC } from "react"

type TSTypeProps = {
  /** The text of a source file, from a `?raw` import */
  source: string
  /** The names of the types to show, in order, eg. a hook's function and props */
  names: readonly string[]
  /**
   * The lines the block shows until the reader expands it
   *
   * @default every line
   */
  maxLines?: number
  /** The text above the block, followed by a colon, eg. "Contract" */
  label?: string
}

/**
 * Types in one CodeBlock, each with its JSDoc, as the source writes them, a
 * blank line between two. A `label` shows above the block, eg. "Contract:".
 *
 * @throws {TypeError} When the source declares no type of a name
 *
 * @example
 * import wheelSource from "../wheel-gesture.ts?raw"
 *
 * <TSType source={wheelSource} names={["UseWheelGestureProps", "UseWheelGestureResult"]} maxLines={10} label="Contract" />
 *
 * @see {@link TSTypeList} for the members of an object or a tuple type
 */
const TSType: FC<TSTypeProps> = ({ source, names, maxLines, label }) => (
  <>
    {label === undefined ? undefined : <p>{label}:</p>}
    <CodeBlock language="ts" hasTitleRow={false} maxLines={maxLines}>
      {names.map(name => getContract(source, name).text).join("\n\n")}
    </CodeBlock>
  </>
)

export { TSType }
export type { TSTypeProps }
