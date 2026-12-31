import { Radio, RadioGroup, RightBrainIcon } from "@mtnt/ui"
import { FlowNode, Input, Output } from "@mtnt/ui/flow-board"
import type { JSONSchema, NodeFormProps, NodeProps } from "@mtnt/ui/flow-board"
import type { FC } from "react"

import { TextField } from "./text-field.tsx"

const NUMBER = { type: "number" } as const

/** The schema of the answer to each type of question */
const ANSWERS = {
  noul: NUMBER,
  choice: { type: "string" },
  score: NUMBER,
  box: {
    type: "object",
    properties: { top: NUMBER, bottom: NUMBER, left: NUMBER, right: NUMBER },
    required: ["top", "bottom", "left", "right"],
  },
} as const satisfies Record<string, JSONSchema>

type JevData = {
  name: string
  model: string
  query: keyof typeof ANSWERS
  question: string
}

const isQuery = (value: string): value is JevData["query"] => value in ANSWERS

/** Asks Jev a typed question about its input. */
const JevNode: FC<NodeProps<JevData>> = ({
  data: { name, model, query, question },
}) => (
  <FlowNode
    icon={<RightBrainIcon aria-label="jev" />}
    hue="purple"
    title={name}
    backend={model}
    mode={query}>
    <Output name="answer" schema={ANSWERS[query]} />
    <Input name="state" schema={{}} />
    <p>{question}</p>
  </FlowNode>
)

const JevForm: FC<NodeFormProps<JevData>> = ({ data, onChange }) => (
  <>
    <TextField
      label="Name"
      description="A question or a verb, eg. is about the yen"
      value={data.name}
      onChange={name => {
        onChange({ name })
      }}
    />
    <RadioGroup
      label="Type of question"
      value={data.query}
      onChange={query => {
        if (isQuery(query)) onChange({ query })
      }}>
      <Radio value="noul">noul: the probability of a yes</Radio>
      <Radio value="choice">choice: one of a few options</Radio>
      <Radio value="score">score: a place on a scale</Radio>
      <Radio value="box">box: a place in an image</Radio>
    </RadioGroup>
    <TextField
      label="Question"
      value={data.question}
      onChange={question => {
        onChange({ question })
      }}
    />
  </>
)

export { JevForm, JevNode }
export type { JevData }
