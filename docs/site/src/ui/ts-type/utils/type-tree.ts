import { findImportedSource } from "@self/utils/kit-sources.ts"
import { findContract, getContract } from "@self/utils/ts-parse.ts"

import { toMemberTree } from "./member-tree.ts"
import type { FindType, TreeNode } from "./member-tree.ts"

// The parser reads a type another file of the kit declares
const PARSE_OPTIONS = { resolveImport: findImportedSource }

/**
 * A type the kit declares: an object or a tuple type, with members to list, or
 * a union of literals or a function, with its type to show
 */
const findType: FindType = (source, name) => {
  const contract = findContract(source, name, PARSE_OPTIONS)

  return contract?.members.length === 0 && contract.definition === undefined
    ? undefined
    : contract
}

/**
 * Lay out the members of a type a kit source declares, with the types they
 * nest, `depth` levels deep
 *
 * @throws {TypeError} When the source declares no type of that name
 *
 * @example
 * getTypeTree(wheelSource, "UseWheelGestureProps", { depth: 1 })[0]?.id
 * // => "UseWheelGestureProps-onWheel"
 */
const getTypeTree = (
  source: string,
  name: string,
  { depth }: { depth: number }
): TreeNode[] =>
  toMemberTree(getContract(source, name, PARSE_OPTIONS), { depth, findType })

export { getTypeTree }
