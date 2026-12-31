import type { ComponentType } from "react"

import type { JSONSchema } from "./utils/schema.js"

/** A place on the board, in cells from its first one. It is negative above or before it */
type CellPosition = {
  /** The column */
  x: number
  /** The row */
  y: number
}

/** An input or an output, as the node keeps it */
type NodeVariable = {
  /** What an output gives, or what an input takes from each node */
  schema: JSONSchema
  /**
   * Whether an input takes several nodes. An output always feeds any number of
   * inputs
   *
   * @default false
   */
  hasMany?: boolean
}

/**
 * The variables a node keeps, by the name of the input or the output: each one the
 * user added, for `Variables` to draw, and each one whose schema the user changed,
 * which replaces the `schema` of that `Input` or `Output`
 */
type NodeVariables = {
  inputs?: Readonly<Record<string, NodeVariable>>
  outputs?: Readonly<Record<string, NodeVariable>>
}

/** The inputs of a node, or its outputs */
type VariableKind = keyof NodeVariables

/** The color of a node's type. Red, yellow and green show how a run went */
type NodeHue = "aqua" | "blue" | "orange" | "purple"

type FlowBoardNode<TData extends object = object> = {
  /** Key of the node, unique on the board */
  id: string
  /** The key of its component in the provider's `nodeTypes` */
  type: string
  /** The column and row of its top left corner, in cells */
  position: CellPosition
  /** What the node's form changes, eg. `{ table: "quotes" }` */
  data: TData
  /** The inputs and outputs the user added or changed */
  variables?: NodeVariables
}

/** The line of a node's frame a port sits on */
type PortSide = "left" | "right"

/** An edge from an output to an input. Its two nodes, its output and its input identify it */
type FlowBoardEdge = {
  /** The `id` of the node the edge leaves */
  from: string
  /** The name of the output it leaves */
  output: string
  /** The `id` of the node the edge enters */
  to: string
  /** The name of the input it enters */
  input: string
  /** The side of its node it leaves, once the user picked one. Else the board does */
  fromSide?: PortSide | undefined
  /** The side of its node it enters, once the user picked one. Else the board does */
  toSide?: PortSide | undefined
}

/** The last run of a node. The backend sets it, and FlowNode shows it */
type NodeRun = {
  status: "waiting" | "running" | "done" | "failed"
  /** One value per output, by its name, eg. `{ rows: [] }` */
  outputs?: Readonly<Record<string, unknown>>
  /** What went wrong, eg. `["404 Not Found"]`. A run may finish with some */
  errors?: readonly string[]
  /** What needs care, eg. `["2026-05-05: no quote"]` */
  warnings?: readonly string[]
  /** How long the run took, in milliseconds */
  duration?: number
}

/**
 * The values of a node's inputs, by the name of the input, then by the `id` of the
 * node that gave the value. An input that takes one node has the same shape, so
 * the code that reads it does not change when a second node comes in
 */
type NodeInputs = Readonly<Record<string, Readonly<Record<string, unknown>>>>

/** What a component in `nodeTypes` gets */
type NodeProps<TData extends object = object> = {
  /** The `id` of the node */
  id: string
  /** The `data` of the node. Its form changes it */
  data: TData
  /** The last run of the node, from the provider's `runs` */
  run?: NodeRun
  /**
   * What the last runs gave each input, by its name, then by the `id` of the node
   * that gave it, eg. `{ rows: { quotes: [] } }`. An input
   * without a value is left out
   */
  inputs: NodeInputs
}

/** What a component in `nodeForms` gets */
type NodeFormProps<TData extends object = object> = {
  /** The `id` of the node */
  id: string
  /** The `data` of the node, with the edits the user has not saved */
  data: TData
  /** Edit fields of `data`. The node gets them when the user saves */
  onChange: (patch: Partial<TData>) => void
}

/**
 * A component of `nodeTypes`. `never` takes a component of any `data`: the board does
 * not know which `data` goes with which `type`
 */
type NodeComponent = ComponentType<NodeProps<never>>

/** A component of `nodeForms`, which takes any `data` as `NodeComponent` does */
type NodeFormComponent = ComponentType<{
  id: string
  data: never
  onChange: (patch: object) => void
}>

/** An input or an output, as the node draws it */
type BoardPort = {
  nodeId: string
  kind: VariableKind
  /** Where its port sits, unless an edge moves it */
  portSide: PortSide
  /** The name of the input or the output */
  name: string
  schema: JSONSchema
  /** Whether an input takes several nodes */
  hasMany: boolean
  /** Whether its name shows next to its port */
  hasLabel: boolean
  /** Its row, from the top of its node */
  row: number
}

/** The width and height of a node, in cells */
type NodeSize = { columns: number; rows: number }

/** A rectangle of the board, in cells */
type CellArea = CellPosition & NodeSize

/** A node the edges go around */
type RoutedNode = CellArea & Pick<FlowBoardNode, "id" | "type">

/** An end of an edge: the cell of its port, and the side of the node the port sits on */
type RoutedEnd = CellPosition & { side: PortSide }

/** The two ends of an edge: its output, and its input */
type RoutedEdge = { from: RoutedEnd; to: RoutedEnd }

/**
 * Finds a route for each edge, in the order of `edges`: the cell of its output, each
 * cell it turns at, and the cell of its input. The board draws its own path for an edge
 * whose route is `undefined`
 */
type RouteEdgesFn = (
  edges: readonly RoutedEdge[],
  board: { nodes: readonly RoutedNode[] }
) => readonly (readonly CellPosition[] | undefined)[]

/** Which part of the board shows, and how large */
type FlowBoardCamera = {
  /** The column at the left edge of the board. Negative left of the first one */
  x: number
  /** The row at its top edge. Negative above the first one */
  y: number
  /** From 0.25 to 2, in steps of 0.25. 1 is 100% */
  zoom: number
}

export type {
  BoardPort,
  CellArea,
  CellPosition,
  FlowBoardCamera,
  FlowBoardEdge,
  FlowBoardNode,
  NodeComponent,
  NodeFormComponent,
  NodeFormProps,
  NodeHue,
  NodeInputs,
  NodeProps,
  NodeRun,
  VariableKind,
  NodeSize,
  NodeVariable,
  NodeVariables,
  PortSide,
  RoutedEdge,
  RoutedEnd,
  RoutedNode,
  RouteEdgesFn,
}
