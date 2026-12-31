import type {
  FlowBoardEdge,
  FlowBoardNode,
  JSONSchema,
  NodeRun,
} from "@mtnt/ui/flow-board"

import type { ComputeData } from "./compute-node.tsx"
import type { CronData } from "./cron-node.tsx"
import type { DataNodeData } from "./data-node.tsx"
import type { JevData } from "./jev-node.tsx"
import type { LlmData } from "./llm-node.tsx"

const TEXT = { type: "string" } as const
const NUMBER = { type: "number" } as const
const DAYS = { type: "array", items: TEXT } as const

const toObject = (properties: Record<string, JSONSchema>): JSONSchema => ({
  type: "object",
  properties,
  required: Object.keys(properties),
})
const toRows = (properties: Record<string, JSONSchema>): JSONSchema => ({
  type: "array",
  items: toObject(properties),
})

const QUOTES = toRows({ date: TEXT, bid: NUMBER, ask: NUMBER })
const PRICE = toObject({ bid: NUMBER, ask: NUMBER })
const TRADES = toRows({ date: TEXT, gross: NUMBER })

const NODES: FlowBoardNode[] = [
  {
    id: "mornings",
    type: "cron",
    position: { x: 2, y: 1 },
    data: {
      name: "mornings",
      schedule: "54 9 * * *",
      timeZone: "Asia/Tokyo",
    } satisfies CronData,
  },
  {
    id: "news",
    type: "compute",
    position: { x: 42, y: 1 },
    data: {
      name: "get news",
      description: "The headlines of a day",
      code: `export const powerline = {
  backend: "fetch",
  mode: "GET",
}

export const compute = async (
  { day },
  { fetch }
) => {
  const response =
    await fetch("/headlines?day=" + day.mornings)
  return { headlines: await response.json() }
}`,
    } satisfies ComputeData,
    variables: {
      inputs: { day: { schema: TEXT } },
      outputs: { headlines: { schema: toRows({ title: TEXT }) } },
    },
  },
  {
    id: "yen-news",
    type: "jev",
    position: { x: 82, y: 1 },
    data: {
      name: "is about the yen",
      model: "jev 1.14",
      query: "noul",
      question: "Is a headline about the yen?",
    } satisfies JevData,
  },
  {
    id: "summary",
    type: "llm",
    position: { x: 122, y: 1 },
    data: {
      name: "summarize news",
      model: "claude-sonnet-5-6",
      prompt: "Sum up what moves the yen today",
      answer: TEXT,
    } satisfies LlmData,
    variables: { inputs: { context: { schema: {}, hasMany: true } } },
  },
  {
    id: "today",
    type: "text",
    position: { x: 162, y: 1 },
    data: { name: "today" },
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
      value: QUOTES,
    } satisfies DataNodeData,
  },
  {
    id: "gaps",
    type: "compute",
    position: { x: 42, y: 11 },
    data: {
      name: "find gaps",
      description: "Finds the days without a quote",
      code: `export const compute = ({ quotes }) => ({
  days: Object.values(quotes)
    .flat()
    .filter(quote => !quote.bid)
    .map(quote => quote.date),
})`,
    } satisfies ComputeData,
    variables: {
      inputs: { quotes: { schema: QUOTES } },
      outputs: { days: { schema: DAYS } },
    },
  },
  {
    id: "trades",
    type: "compute",
    position: { x: 82, y: 11 },
    data: {
      name: "simulate trades",
      description: "Sells at the entry and buys back at the exit",
      code: `export const compute = ({ days, isLow }) => ({
  trades: isLow.spread
    ? Object.values(days)
        .flat()
        .map(date => ({ date, gross: 3.1 }))
    : [],
})`,
    } satisfies ComputeData,
    variables: {
      inputs: {
        days: { schema: DAYS },
        isLow: { schema: { type: "boolean" } },
      },
      outputs: { trades: { schema: TRADES } },
    },
  },
  {
    id: "journal",
    type: "data",
    position: { x: 122, y: 11 },
    data: {
      name: "journal",
      backend: "sqlite",
      access: "write",
      source: "journal",
      value: TRADES,
    } satisfies DataNodeData,
  },
  {
    id: "price",
    type: "data",
    position: { x: 2, y: 23 },
    data: {
      name: "last price",
      backend: "redis",
      access: "read",
      source: "usd_jpy:last",
      value: PRICE,
    } satisfies DataNodeData,
  },
  {
    id: "spread",
    type: "compute",
    position: { x: 42, y: 23 },
    data: {
      name: "is spread low",
      description: "Is ask - bid under the limit?",
      code: `export const compute = ({ price, limit = {} }) => {
  const [{ bid, ask }] = Object.values(price)
  const [max = 0.01] = Object.values(limit)

  return { isLow: ask - bid < max }
}`,
    } satisfies ComputeData,
    variables: {
      inputs: { price: { schema: PRICE }, limit: { schema: NUMBER } },
      outputs: { isLow: { schema: { type: "boolean" } } },
    },
  },
]

const EDGES: FlowBoardEdge[] = [
  ["mornings", "plannedAt", "news", "day"],
  ["news", "headlines", "yen-news", "state"],
  ["yen-news", "answer", "summary", "context"],
  ["summary", "answer", "today", "text"],
  ["quotes", "rows", "gaps", "quotes"],
  ["gaps", "days", "trades", "days"],
  ["trades", "trades", "journal", "rows"],
  ["price", "value", "spread", "price"],
  ["spread", "isLow", "trades", "isLow"],
].map(([from = "", output = "", to = "", input = ""]) => ({
  from,
  output,
  to,
  input,
}))

/** What the app's backend would report */
const RUNS: Readonly<Record<string, NodeRun>> = {
  "mornings": {
    status: "done",
    outputs: { plannedAt: "2026-12-28T00:54:00Z" },
  },
  "news": {
    status: "done",
    outputs: {
      headlines: [
        { title: "Yen climbs as traders weigh a rate rise" },
        { title: "" },
        { title: "Tokyo shares end the day flat" },
      ],
    },
    warnings: ["[1].title: empty"],
    duration: 340,
  },
  "yen-news": { status: "done", outputs: { answer: 0.93 }, duration: 90 },
  "summary": { status: "running" },
  "today": { status: "waiting" },
  "quotes": {
    status: "done",
    outputs: {
      rows: [
        { date: "2026-12-23", bid: 157.112, ask: 157.116 },
        { date: "2026-12-24", bid: 156.98, ask: 156.985 },
        { date: "2026-12-25", bid: 157.04, ask: 157.046 },
      ],
    },
    duration: 18,
  },
  "gaps": { status: "done", outputs: { days: ["2026-12-25"] }, duration: 2 },
  "trades": {
    status: "done",
    outputs: {
      trades: [
        { date: "2026-12-23", gross: 3.1 },
        { date: "2026-12-24", gross: -0.4 },
      ],
    },
    warnings: ["2026-12-25: a bank holiday in London"],
    errors: ["2026-12-26: no quote at 09:55"],
    duration: 6,
  },
  "journal": { status: "done", duration: 4 },
  "price": {
    status: "done",
    outputs: { value: { bid: 157.04, ask: 157.046 } },
    warnings: ["The price is 4 minutes old"],
    duration: 1,
  },
  "spread": { status: "done", outputs: { isLow: true }, duration: 1 },
}

export { EDGES, NODES, RUNS }
