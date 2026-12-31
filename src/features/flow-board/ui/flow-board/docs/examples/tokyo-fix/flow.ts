import type {
  FlowBoardEdge,
  FlowBoardNode,
  JSONSchema,
} from "@mtnt/ui/flow-board"

import type { SettingsData } from "./settings-node.tsx"
import type { ComputeData } from "../../../../flow-node/docs/examples/node-types/compute-node.tsx"
import type { DataNodeData } from "../../../../flow-node/docs/examples/node-types/data-node.tsx"
import type {
  ChartData,
  TableData,
} from "../../../../flow-node/docs/examples/node-types/view-nodes.tsx"

const toObjectSchema = (
  properties: Readonly<Record<string, JSONSchema>>
): JSONSchema => ({
  type: "object",
  properties,
  required: Object.keys(properties),
})

const TEXT = { type: "string" } as const
const NUMBER = { type: "number" } as const

const QUOTE = toObjectSchema({
  date: TEXT,
  time: TEXT,
  bid: NUMBER,
  ask: NUMBER,
})
const DAYS = { type: "array", items: TEXT } as const
const SETTINGS = { type: "object" } as const
const TRADES: JSONSchema = {
  type: "array",
  items: toObjectSchema({ date: TEXT, gross: NUMBER }),
}
const RESULTS: JSONSchema = {
  type: "array",
  items: toObjectSchema({
    date: TEXT,
    gross: NUMBER,
    net: NUMBER,
    total: NUMBER,
  }),
}

const TOKYO_NODES: FlowBoardNode[] = [
  {
    id: "holidays",
    type: "compute",
    position: { x: 2, y: 1 },
    data: {
      name: "get holidays",
      description: "The days the banks of Japan close",
      code: `export const powerline = {
  backend: "fetch",
  mode: "GET",
}

export const compute = async (_, { fetch }) => {
  const response = await fetch("/holidays")
  return { holidays: await response.json() }
}`,
    } satisfies ComputeData,
    variables: { outputs: { holidays: { schema: DAYS } } },
  },
  {
    id: "quotes",
    type: "data",
    position: { x: 2, y: 11 },
    data: {
      name: "quotes",
      backend: "postgres",
      access: "read",
      source: "quotes",
      value: { type: "array", items: QUOTE },
    } satisfies DataNodeData,
  },
  {
    id: "strategy",
    type: "settings",
    position: { x: 2, y: 24 },
    data: {
      entry: "09:55",
      exit: "10:20",
      commission: "0.6",
    } satisfies SettingsData,
  },
  {
    id: "gotobi",
    type: "compute",
    position: { x: 42, y: 1 },
    data: {
      name: "find gotobi days",
      description: "The 5th, 10th, 15th… or the last business day before it",
      code: `export const compute = ({ holidays }) => {
  const closed = Object.values(holidays).flat()
  const DAY = 24 * 60 * 60 * 1000
  const format = day =>
    new Date(day).toJSON().slice(0, 10)
  const isOpen = day =>
    new Date(day).getUTCDay() % 6 > 0 &&
    !closed.includes(format(day))

  // The 5th, 10th, 15th… or the last
  // business day before it
  const days = new Set()
  const last = Date.parse("2026-10-30")
  let day = Date.parse("2025-11-05")
  for (; day <= last; day += DAY) {
    if (new Date(day).getUTCDate() % 5)
      continue
    let open = day
    while (!isOpen(open)) open -= DAY
    days.add(format(open))
  }

  return { days: [...days] }
}`,
    } satisfies ComputeData,
    variables: {
      inputs: { holidays: { schema: DAYS } },
      outputs: { days: { schema: DAYS } },
    },
  },
  {
    id: "trades",
    type: "compute",
    position: { x: 82, y: 1 },
    data: {
      name: "simulate trades",
      description: "Sells at the entry and buys back at the exit",
      code: `export const compute = ({ days, quotes, settings }) => {
  // Each input is grouped by the node that
  // gives it, eg. { strategy: { entry } }
  const { entry, exit } = settings.strategy
  const rows = Object.values(quotes).flat()
  const dates = Object.values(days).flat()

  const find = (date, time) =>
    rows.find(
      row => row.date === date &&
        row.time === time
    )
  // Sell at the bid, buy at the ask
  const trades = dates.flatMap(date => {
    const sold = find(date, entry)?.bid
    const bought = find(date, exit)?.ask
    if (!sold || !bought) return []
    const gross =
      1e4 * (sold - bought) / sold
    return [{ date, gross }]
  })

  return { trades }
}`,
    } satisfies ComputeData,
    variables: {
      inputs: {
        days: { schema: DAYS },
        quotes: { schema: { type: "array", items: QUOTE } },
        settings: { schema: SETTINGS },
      },
      outputs: { trades: { schema: TRADES } },
    },
  },
  {
    id: "costs",
    type: "compute",
    position: { x: 122, y: 1 },
    data: {
      name: "subtract costs",
      description: "Takes off the commission, and adds up the total",
      code: `export const compute = ({ trades, settings }) => {
  const { commission } = settings.strategy
  let total = 0
  const results = Object.values(trades)
    .flat()
    .map(trade => {
      const net = trade.gross - commission
      total += net
      return { ...trade, net, total }
    })

  return { results }
}`,
    } satisfies ComputeData,
    variables: {
      inputs: {
        trades: { schema: TRADES },
        settings: { schema: SETTINGS },
      },
      outputs: { results: { schema: RESULTS } },
    },
  },
  {
    id: "statistics",
    type: "compute",
    position: { x: 162, y: 1 },
    data: {
      name: "test the mean",
      description: "Is the mean more than luck?",
      code: `export const compute = ({ results }) => {
  const sum = list =>
    list.reduce((a, b) => a + b, 0)
  const nets = Object.values(results)
    .flat()
    .map(result => result.net)
  const n = nets.length
  if (n < 2) return { statistics: { trades: n } }

  const mean = sum(nets) / n
  const variance = sum(
    nets.map(net => (net - mean) ** 2)
  ) / (n - 1)
  const won = nets.filter(net => net > 0)
  return {
    statistics: {
      trades: n,
      "mean, bp": mean,
      "t-statistic":
        mean / Math.sqrt(variance / n),
      "won, %": 100 * won.length / n,
    },
  }
}`,
    } satisfies ComputeData,
    variables: {
      inputs: { results: { schema: RESULTS } },
      outputs: { statistics: { schema: { type: "object" } } },
    },
  },
  {
    id: "total-return",
    type: "chart",
    position: { x: 162, y: 12 },
    data: { name: "total return", x: "date", y: "total" } satisfies ChartData,
  },
  {
    id: "summary",
    type: "fields",
    position: { x: 202, y: 1 },
    data: { name: "summary" },
  },
  {
    id: "last-trades",
    type: "table",
    position: { x: 162, y: 30 },
    data: {
      name: "last trades",
      columns: "date, gross, net, total",
    } satisfies TableData,
  },
]

const TOKYO_EDGES: FlowBoardEdge[] = [
  ["holidays", "holidays", "gotobi", "holidays"],
  ["gotobi", "days", "trades", "days"],
  ["quotes", "rows", "trades", "quotes"],
  ["strategy", "settings", "trades", "settings"],
  ["trades", "trades", "costs", "trades"],
  ["strategy", "settings", "costs", "settings"],
  ["costs", "results", "total-return", "rows"],
  ["costs", "results", "statistics", "results"],
  ["costs", "results", "last-trades", "rows"],
  ["statistics", "statistics", "summary", "fields"],
].map(([from = "", output = "", to = "", input = ""]) => ({
  from,
  output,
  to,
  input,
}))

export { TOKYO_EDGES, TOKYO_NODES }
