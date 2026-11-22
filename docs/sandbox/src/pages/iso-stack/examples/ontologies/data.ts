/** A node of an ontology's graph, in the shape React Flow takes. The position is in px */
type OntologyNode = {
  id: string
  data: { label: string }
  position: { x: number; y: number }
}

type Ontology = {
  id: string
  title: string
  /** Who owns the ontology */
  owners: string[]
  nodes: OntologyNode[]
}

/** An edge from a node of an ontology to a node of another */
type OntologyEdge = {
  source: string
  target: string
}

/** The ontologies the builder's API returns, from the top level to the bottom */
const ONTOLOGIES: Ontology[] = [
  {
    id: "product-domain",
    title: "Product Domain",
    owners: ["Product Owner"],
    nodes: [
      {
        id: "personas",
        data: { label: "User personas" },
        position: { x: 112, y: 96 },
      },
      {
        id: "concepts",
        data: { label: "Domain concepts" },
        position: { x: 205, y: 104 },
      },
      {
        id: "relationships",
        data: { label: "Relationships" },
        position: { x: 198, y: 197 },
      },
    ],
  },
  {
    id: "specification",
    title: "Specification",
    owners: ["Product Owner", "Designer", "Developer"],
    nodes: [
      {
        id: "design-system",
        data: { label: "UI Design System" },
        position: { x: 4, y: 108 },
      },
      {
        id: "api-contracts",
        data: { label: "API contracts" },
        position: { x: 212, y: 6 },
      },
      {
        id: "db-schema",
        data: { label: "DB schema" },
        position: { x: 296, y: 203 },
      },
    ],
  },
  {
    id: "implementation",
    title: "Implementation",
    owners: ["Developer"],
    nodes: [
      {
        id: "code",
        data: { label: "Code" },
        position: { x: 94, y: 188 },
      },
      {
        id: "tests",
        data: { label: "Tests" },
        position: { x: 307, y: 94 },
      },
      {
        id: "infrastructure",
        data: { label: "Infrastructure" },
        position: { x: 189, y: 306 },
      },
    ],
  },
]

const ONTOLOGY_EDGES: OntologyEdge[] = [
  { source: "personas", target: "design-system" },
  { source: "concepts", target: "api-contracts" },
  { source: "design-system", target: "code" },
  { source: "api-contracts", target: "code" },
  { source: "api-contracts", target: "infrastructure" },
  { source: "db-schema", target: "infrastructure" },
]

export { ONTOLOGIES, ONTOLOGY_EDGES }
export type { Ontology, OntologyEdge, OntologyNode }
