---
stage: alpha
---

# Flow board

`FlowBoard` draws a flow as nodes and edges on the cell grid, and lets the user
edit it. The app keeps the flow as plain data, and its backend runs it.

## Vocabulary

| Term          | Means                                                                                  |
| :------------ | :------------------------------------------------------------------------------------- |
| node          | a step of the flow, eg. `quotes`. The app draws it with a component per `type`         |
| input, output | what a node takes or gives, by its name, with a JSON Schema                            |
| variable      | an input or an output the user can edit, which the node keeps in its `variables`       |
| port          | the button of an input or an output on the line of the node's frame                    |
| edge          | a line from an output of one node to an input of another                               |
| broken edge   | an edge whose output no longer fits its input, drawn red and dashed                    |
| run           | what the last run of a node gave: its status, its outputs and its errors               |
| draft         | the edits of a node the user has not saved                                             |
| unrelated     | a node or an edge that neither feeds the selected node nor reads from it, at any depth |
| camera        | the part of the board that shows, and its zoom                                         |

## Contract

```tsx
import {
  FlowBoard,
  FlowBoardProvider,
  FlowBoardToolbar,
  reduceFlowBoard,
  toFlowBoardState,
} from "@mtnt/ui/flow-board"

const [state, dispatch] = useReducer(
  reduceFlowBoard,
  { nodes: NODES, edges: EDGES },
  toFlowBoardState
)

<FlowBoardProvider
  state={state}
  onAction={dispatch}
  nodeTypes={NODE_TYPES}
  nodeForms={NODE_FORMS}
  runs={runs}>
  <FlowBoard aria-label="Tokyo fix">
    <FlowBoardToolbar />
  </FlowBoard>
</FlowBoardProvider>
```

## State

- The app keeps the whole state: the nodes, the edges, the camera, the
  selection, the drawer and the drafts
- `reduceFlowBoard` makes each change, the user's and the app's
- The state is plain data, so `JSON.stringify` saves it and `toFlowBoardState`
  opens it again
- `runs` is apart from the state, because the backend gives it
- The board does not check the state or the `runs`. An app gives it only data it
  trusts

## Nodes

- A node only draws. The board reports a run the user asks for, and never runs a
  node
- The key of a node is its `id`, not its title
- A node sits at a whole column and row
- A node shows its content. The user edits it in the drawer, and the node
  changes on a save, not before
- A save needs each edited schema to be correct, and its example to fit it. The
  board checks an example against neither a `format` nor a `pattern`

## Zoom

- A zoom changes the size of the cell, so a line stays 1px and sits on a whole
  pixel at every zoom
- A zoom goes from 25% to 200%, in steps of 25%
- A node that counts its sizes in cells follows the zoom. A size in pixels does
  not
- The cell under the pointer stays where it is

## Edges

The board refuses an edge the user draws, and says why, when:

- The output's schema does not fit the input's
- The edge closes a cycle
- The input takes one node and has one, or the same node feeds it already

A change that makes an edge not fit breaks the edge, and does not remove it.

With `hasAutoSides`, the board picks the side of each port:

- A port sits on the side its other node is on
- Two nodes that share a column join on the left
- A side the user picked with a click stays, until a second click

The board draws the shortest steps between two ports. An app that wants the
edges to go around the nodes passes `routeEdges`, eg. from `useEdgeRouter` with
its own copy of `libavoid-js`. The kit does not contain that library, because
its license is LGPL-2.1.

## Not built

- Groups of nodes, and a flow used as one node
- Nodes that branch, repeat or wait for an approval
- Undo, copy and paste
- A selection of several nodes
- A minimap
