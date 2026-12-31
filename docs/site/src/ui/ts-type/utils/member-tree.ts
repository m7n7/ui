import { distinct } from "@asd14/m/array"

import { formatMemberId } from "./member-id.ts"
import type { Contract, ContractMember } from "../../../utils/ts-parse.ts"

/** A member's line, and the types it nests, links to or opens in a popover */
type MemberNode = {
  kind: "member"
  /**
   * The id of its line, eg. `UseDragGestureProps-onMove`. A name in two
   * branches of a union gets a number on its second, eg. `ButtonProps-size-2`
   */
  id: string
  member: ContractMember
  /** The types its line names that nest above it, each with the id it nests at */
  links: { name: string; id: string }[]
  /** The types its line names that open a popover, eg. `SpinnerSize` */
  popovers: PopoverNode[]
  /** The members of the object type it is, eg. `width`, `height` for `ElementSize` */
  members: TreeNode[]
  /** Its function's parameters that nest a type, eg. `delta: DragDelta` */
  parameters: ParameterNode[]
}

/** A parameter of a member's function, and the members of its type */
type ParameterNode = {
  /** The id of its line, eg. `UseDragGestureProps-onMove-delta` */
  id: string
  name: string
  type: string
  members: TreeNode[]
}

/**
 * A union of object types on a side of an `&`, by branch: the type takes the
 * members of one branch, eg. Button's `variant` and `size`
 */
type UnionNode = { kind: "union"; branches: MemberNode[][] }

/** A line of a type's list: a member, or a union of branches of members */
type TreeNode = MemberNode | UnionNode

/** A type a line names, its type on one line, and the lines of its comment */
type PopoverNode = { name: string; type: string; comment: string[] }

/**
 * Find the type a name stands for, from the text of the file that names it: an
 * object or a tuple type, with members, or a type with a `definition`. Any
 * other name has none
 */
type FindType = (source: string, name: string) => Contract | undefined

/**
 * One name of a type, or a list of it, with or without its type arguments, eg.
 * `DragDelta`, `readonly IsoCell[]` or `TabsItem<TValue>[]`. Its group is the
 * name
 */
const TYPE_NAME = /^(?:readonly )?([A-Z]\w*)(?:<[^<>(){}]*>)?(?:\[\])?$/

/**
 * A type that keeps the members of the one it wraps, with a new modifier on
 * each, eg. `Partial<CopyButtonLabels>`. Its group is the wrapped type
 */
const WRAPPER = /^(?:Partial|Readonly|Required)<(.+)>$/

/**
 * Find the names of types a type is: itself, or each branch of its union, eg.
 * `ButtonVariant` in `ButtonVariant | "ghost"`, through a `Partial`, a
 * `Readonly` or a `Required`. Any other type with brackets,
 * eg. a function, has none, as a `|` inside it splits no union
 */
const findTypeNames = (type: string): string[] => {
  const wrapped = WRAPPER.exec(type)?.[1]
  if (wrapped !== undefined) return findTypeNames(wrapped)

  const name = TYPE_NAME.exec(type)?.[1]
  if (name !== undefined) return [name]

  return /[(<{]/.test(type)
    ? []
    : type.split("|").flatMap(branch => {
        const branchName = TYPE_NAME.exec(branch.trim())?.[1]

        return branchName === undefined ? [] : [branchName]
      })
}

/**
 * Lay out the members of a type in reading order, with the types they nest.
 * A member nests the type it is, eg. `size: ElementSize`, or lists, eg.
 * `blocks: readonly IsoCell[]`, each named type of its union, and the type of
 * each parameter of its function, eg. `delta: DragDelta`. A type nests only
 * at its first use. Each later use links to it, so each id appears once. A
 * union of literals or a function the line names, eg. `SpinnerSize`, never
 * nests: each use opens it in a popover. A union of object types follows the
 * members, by branch.
 *
 * @example
 * toMemberTree(dragProps, { depth: 1, findType }).flatMap(node => node.kind === "union" ? [] : [[
 *   node.id,
 *   node.parameters.map(parameter => parameter.id),
 *   node.links.map(link => link.id),
 * ]])
 * // => [
 * //   ["UseDragGestureProps-onMove", ["UseDragGestureProps-onMove-delta"], []],
 * //   ["UseDragGestureProps-onEnd", [], ["UseDragGestureProps-onMove-delta"]],
 * // ]
 */
const toMemberTree = (
  contract: Contract,
  { depth, findType }: { depth: number; findType: FindType }
): TreeNode[] => {
  // The ids given so far, so a name in two branches gets two
  const usedIds = new Set<string>()
  const toId = (base: string, count = 1): string => {
    const id = count === 1 ? base : `${base}-${String(count)}`
    if (usedIds.has(id)) return toId(base, count + 1)

    usedIds.add(id)

    return id
  }

  // The id each type nests at, in the order a reader meets them. The type
  // itself is the list, so it never nests, and a link to it has no target
  const nestIds = new Map<string, string | undefined>([
    [contract.name, undefined],
  ])

  const toNodes = (type: Contract, levels: number): TreeNode[] => {
    // The object types a type names that have not nested yet, and their
    // members. Each nests at `id`
    const nestTypes = (
      { source, type, id }: { source: string; type: string; id: string },
      levels: number
    ): TreeNode[] =>
      (levels > 0 ? findTypeNames(type) : []).flatMap(name => {
        const contract = nestIds.has(name) ? undefined : findType(source, name)
        if (contract?.definition !== undefined || contract === undefined) {
          return []
        }

        nestIds.set(name, id)

        return toNodes(contract, levels - 1)
      })

    const toMemberNode = (member: ContractMember): MemberNode => {
      const id = toId(formatMemberId(type.name, member.name))
      const line = [member.type, ...member.parameters.map(({ type }) => type)]
      const links = [...nestIds].flatMap(([name, nestId]) =>
        nestId !== undefined &&
        line.some(text => new RegExp(`\\b${name}\\b`).test(text))
          ? [{ name, id: nestId }]
          : []
      )

      // Every name in the line, eg. `ButtonSize` in `Exclude<ButtonSize, "inline">`
      const popovers = distinct(
        member.type.match(/\b[A-Z]\w*\b/g) ?? []
      ).flatMap(name => {
        const found = findType(member.source, name)

        return found?.definition === undefined
          ? []
          : [{ name, type: found.definition, comment: found.comment }]
      })

      return {
        kind: "member",
        id,
        member,
        links,
        popovers,
        members: nestTypes(
          { source: member.source, type: member.type, id },
          levels
        ),
        parameters: member.parameters.flatMap(parameter => {
          const parameterId = `${id}-${parameter.name}`
          const members = nestTypes(
            { source: member.source, type: parameter.type, id: parameterId },
            levels
          )

          return members.length === 0
            ? []
            : [
                {
                  id: parameterId,
                  name: parameter.name,
                  type: parameter.type,
                  members,
                },
              ]
        }),
      }
    }

    return [
      ...type.members.map(toMemberNode),
      ...type.unions.map(branches => ({
        kind: "union" as const,
        branches: branches.map(branch => branch.map(toMemberNode)),
      })),
    ]
  }

  return toNodes(contract, depth)
}

/**
 * Every id of a tree's lines, its members' and their parameters', at every
 * depth
 *
 * @example
 * toTreeIds(toMemberTree(dragProps, { depth: 1, findType }))
 * // => ["UseDragGestureProps-onMove", "UseDragGestureProps-onMove-delta", "DragDelta-dx", …]
 */
const toTreeIds = (nodes: TreeNode[]): string[] =>
  nodes.flatMap(node =>
    node.kind === "union"
      ? node.branches.flatMap(toTreeIds)
      : [
          node.id,
          ...toTreeIds(node.members),
          ...node.parameters.flatMap(parameter => [
            parameter.id,
            ...toTreeIds(parameter.members),
          ]),
        ]
  )

export { toMemberTree, toTreeIds }
export type {
  FindType,
  MemberNode,
  ParameterNode,
  PopoverNode,
  TreeNode,
  UnionNode,
}
