import { read } from "@asd14/m/object"

import { findEdgeMismatch, formatEdge } from "./connection.js"
import type { Ports } from "./connection.js"
import { formatPortKey } from "./port-key.js"
import { reviewSchemaDraft, toSchemaDraft } from "./schema-draft.js"
import type { SchemaDraft } from "./schema-draft.js"
import type {
  BoardPort,
  FlowBoardEdge,
  FlowBoardNode,
  VariableKind,
  NodeVariable,
} from "../types.js"

/** The edits of one input or output */
type VariableDraft = SchemaDraft & {
  /** Whether an input takes several nodes */
  hasMany: boolean
}

/**
 * The edited inputs of a node, or its edited outputs, by their name. A save removes
 * one that is `"removed"`
 */
type VariableDrafts = Readonly<Record<string, VariableDraft | "removed">>

/** The edits of a node that are not saved. A part without an edit is left out */
type NodeDraft = {
  /** The edited fields of its `data` */
  data?: object
  inputs?: VariableDrafts
  outputs?: VariableDrafts
}

const KINDS = ["inputs", "outputs"] as const satisfies readonly VariableKind[]

// A review is cached by its draft, and the drawer reads each variable on every render. A
// port keeps its object until it changes, so its draft holds
const SAVED_DRAFTS = new WeakMap<BoardPort, VariableDraft>()

/** Convert the schema a port has now to the texts of its form */
const toSavedDraft = (port: BoardPort): VariableDraft => {
  const draft = SAVED_DRAFTS.get(port) ?? {
    ...toSchemaDraft(port.schema),
    hasMany: port.hasMany,
  }
  SAVED_DRAFTS.set(port, draft)

  return draft
}

/**
 * Convert the inputs, or the outputs, of a node to the texts of their forms, from the top: the variables
 * the board draws, with the edits over them, then the new ones.
 */
const toDraftVariables = (
  draft: VariableDrafts = {},
  { nodeId, kind, ports }: { nodeId: string; kind: VariableKind; ports: Ports }
): Record<string, VariableDraft> => {
  const saved: VariableDrafts = Object.fromEntries(
    Object.values(ports)
      .filter(port => port.nodeId === nodeId && port.kind === kind)
      .toSorted((left, right) => left.row - right.row)
      .map(port => [port.name, toSavedDraft(port)])
  )

  return Object.fromEntries(
    Object.entries({ ...saved, ...draft }).filter(
      (entry): entry is [string, VariableDraft] => entry[1] !== "removed"
    )
  )
}

/** Whether every schema of some variables is correct, and fits its example */
const areVariablesCorrect = (draft: VariableDrafts = {}): boolean =>
  Object.values(draft).every(
    item => item === "removed" || "schema" in reviewSchemaDraft(item)
  )

/** Whether the node can take the draft */
const isDraftCorrect = ({ inputs, outputs }: NodeDraft): boolean =>
  areVariablesCorrect(inputs) && areVariablesCorrect(outputs)

/**
 * List the edges a draft of one variable breaks, each with why. A draft with a
 * mistake breaks none, because the node cannot take it.
 *
 * @example
 * listBrokenEdges(draft, { port, ports, edges })
 * // => ["quotes.rows to gaps.quotes: [].bid: string, expected number"]
 */
const listBrokenEdges = (
  draft: VariableDraft,
  {
    port,
    ports,
    edges,
  }: { port: BoardPort; ports: Ports; edges: readonly FlowBoardEdge[] }
): string[] => {
  const review = reviewSchemaDraft(draft)
  if (!("schema" in review)) return []

  const { nodeId, kind, name } = port
  const nextPorts = {
    ...ports,
    [formatPortKey(port)]: {
      ...port,
      schema: review.schema,
      hasMany: draft.hasMany,
    },
  }

  return edges
    .filter(edge =>
      kind === "outputs"
        ? edge.from === nodeId && edge.output === name
        : edge.to === nodeId && edge.input === name
    )
    .flatMap(edge => {
      const problem = findEdgeMismatch(edge, { ports: nextPorts, edges })
      return problem === undefined ? [] : [`${formatEdge(edge)}: ${problem}`]
    })
}

/** List the edges of the variables a draft removes */
const listRemovedEdges = (
  { inputs, outputs }: NodeDraft,
  { nodeId, edges }: { nodeId: string; edges: readonly FlowBoardEdge[] }
): FlowBoardEdge[] =>
  edges.filter(
    ({ from, output, to, input }) =>
      (from === nodeId && read(output, outputs ?? {}) === "removed") ||
      (to === nodeId && read(input, inputs ?? {}) === "removed")
  )

const applyVariableDrafts = (
  variables: Readonly<Record<string, NodeVariable>> = {},
  draft: VariableDrafts = {}
): Record<string, NodeVariable> => {
  // A Map keeps the order of the names, and takes any name, eg. `__proto__`
  const next = new Map(Object.entries(variables))

  for (const [name, item] of Object.entries(draft)) {
    if (item === "removed") {
      next.delete(name)
      continue
    }

    const review = reviewSchemaDraft(item)
    if (!("schema" in review)) {
      throw new TypeError(`The schema of "${name}" has a mistake`)
    }

    next.set(name, {
      schema: review.schema,
      ...(item.hasMany ? { hasMany: true } : {}),
    })
  }

  return Object.fromEntries(next)
}

/**
 * Lay the edits of a node over it.
 *
 * @throws {TypeError} When a schema of the draft has a mistake
 */
const applyDraft = (node: FlowBoardNode, draft: NodeDraft): FlowBoardNode => {
  const editedKinds = KINDS.filter(kind => draft[kind] !== undefined)

  return {
    ...node,
    data: { ...node.data, ...draft.data },
    ...(editedKinds.length === 0
      ? {}
      : {
          variables: {
            ...node.variables,
            ...Object.fromEntries(
              editedKinds.map(kind => [
                kind,
                applyVariableDrafts(node.variables?.[kind], draft[kind]),
              ])
            ),
          },
        }),
  }
}

export {
  applyDraft,
  isDraftCorrect,
  areVariablesCorrect,
  listBrokenEdges,
  listRemovedEdges,
  toDraftVariables,
}
export type { NodeDraft, VariableDrafts, VariableDraft }
