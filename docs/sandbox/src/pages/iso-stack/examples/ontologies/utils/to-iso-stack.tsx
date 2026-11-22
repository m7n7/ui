import { Heading, PeopleIcon, PersonIcon, Tag } from "@asd14/ui"
import type { IsoLevel, IsoLink, Tone } from "@asd14/ui"

import type { Ontology, OntologyEdge } from "../data.ts"

/** Cells along each side of a pane */
const GRID = 4
/** Pixels of a cell in the ontology's graph, so a node's position snaps to a cell */
const CELL_PX = 100
const TONES: Tone[] = ["info", "warning", "success"]

const joinNames = (names: string[]) =>
  names.length < 2
    ? names.join("")
    : `${names.slice(0, -1).join(", ")} & ${names.at(-1)}`

const clampCell = (position: number) =>
  Math.min(GRID - 1, Math.max(0, Math.round(position / CELL_PX)))

/**
 * Turn ontologies into the props of an IsoStack: one level per ontology, one
 * cell per node, snapped to the grid by its position. A solid "generate" link
 * goes down and a dashed "reconcile" link goes up between consecutive
 * ontologies, and each edge across ontologies is a dashed cell link.
 *
 * @example
 * <IsoStack
 *   aria-label="Ontologies"
 *   {...toIsoStack(ONTOLOGIES, ONTOLOGY_EDGES)}
 * />
 */
const toIsoStack = (
  ontologies: readonly Ontology[],
  edges: readonly OntologyEdge[]
): { levels: IsoLevel[]; links: IsoLink[] } => {
  const ontologyOfNode = new Map(
    ontologies.flatMap(ontology =>
      ontology.nodes.map(node => [node.id, ontology.id] as const)
    )
  )

  const levels = ontologies.map((ontology, index): IsoLevel => ({
    id: ontology.id,
    panes: [
      {
        id: ontology.id,
        label: ontology.title,
        columns: GRID,
        rows: GRID,
        tone: TONES[index % TONES.length] ?? "accent",
        cells: ontology.nodes.map(node => ({
          id: node.id,
          column: clampCell(node.position.x),
          row: clampCell(node.position.y),
          label: node.data.label,
        })),
      },
    ],
    start: (
      <div className="grid gap-1">
        <div className="flex items-center gap-1">
          {ontology.owners.length > 1 ? <PeopleIcon /> : <PersonIcon />}
          <span>{joinNames(ontology.owners)}</span>
        </div>
        <span className="text-secondary">
          {ontology.owners.length > 1 ? "co-own" : "own"}
        </span>
      </div>
    ),
    end: (
      <div className="grid gap-1">
        <div className="flex items-center gap-1">
          <Tag>{index + 1}</Tag>
          <Heading level={3}>{ontology.title}</Heading>
        </div>
        <ul className="m-0 pl-0 list-none text-secondary">
          {ontology.nodes.map(node => (
            <li key={node.id}>{node.data.label}</li>
          ))}
        </ul>
      </div>
    ),
  }))

  const betweenLinks = ontologies
    .slice(1)
    .flatMap((ontology, index): IsoLink[] => {
      const upper = ontologies[index]?.id ?? ""

      return [
        { from: upper, to: ontology.id, label: "generate" },
        {
          from: ontology.id,
          to: upper,
          label: "reconcile",
          variant: "dashed",
        },
      ]
    })

  const cellLinks = edges.map((edge): IsoLink => ({
    from: `${ontologyOfNode.get(edge.source)}/${edge.source}`,
    to: `${ontologyOfNode.get(edge.target)}/${edge.target}`,
    variant: "dashed",
  }))

  return { levels, links: [...betweenLinks, ...cellLinks] }
}

export { toIsoStack }
