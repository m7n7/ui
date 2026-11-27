import { Tag } from "@asd14/ui"
import type { FC } from "react"

const Tones: FC = () => (
  <div className="flex flex-wrap items-center gap-2 font-mono">
    <Tag tone="accent">accent</Tag>
    <Tag tone="success">success</Tag>
    <Tag tone="warning">warning</Tag>
    <Tag tone="error">error</Tag>
    <Tag tone="info">info</Tag>
    <Tag tone="important">important</Tag>
  </div>
)

export { Tones }
