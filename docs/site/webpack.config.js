/** @typedef {NonNullable<import("@mdx-js/loader").Options["remarkPlugins"]>} RemarkPlugins */

import { find, flatten, map } from "@asd14/m/array"
import { pipe } from "@asd14/m/function"
import { read } from "@asd14/m/object"
import { isSomething } from "@asd14/m/type-guard"
import { getWebpackConfig } from "@asd14/vblocks/webpack"
import { remarkH3Ids } from "./.webpack/remark-h3-ids.ts"

/**
 * @typedef {(
 *   config: ReturnType<typeof getWebpackConfig>
 * ) => RemarkPlugins | undefined} FindRemarkPlugins
 */

/** @type {FindRemarkPlugins} */
const findRemarkPlugins = pipe(
  read(["module", "rules"]),
  map(read("use")),
  flatten,
  map(read(["options", "remarkPlugins"])),
  find(isSomething)
)

/**
 * Return the webpack config of the docs site: VBlocks', with `remarkH3Ids`
 * added to its MDX loader, so each `###` gets an id after its `##`.
 *
 * @param {Parameters<typeof getWebpackConfig>[0]} environment
 * @param {Parameters<typeof getWebpackConfig>[1]} props
 * @throws {TypeError} When the VBlocks config has no MDX loader
 */
export default (environment, props) => {
  const config = getWebpackConfig(environment, props)
  const remarkPlugins = findRemarkPlugins(config)

  if (remarkPlugins === undefined) {
    throw new TypeError("The VBlocks webpack config has no @mdx-js/loader")
  }

  remarkPlugins.push(remarkH3Ids)

  return config
}
