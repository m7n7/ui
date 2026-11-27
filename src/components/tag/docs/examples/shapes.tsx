import { Tag } from "@asd14/ui"
import type { FC } from "react"

const Shapes: FC = () => (
  <div className="flex flex-wrap items-center gap-2 font-mono">
    <Tag shape="square">square</Tag>
    <Tag shape="round">round</Tag>
    <Tag shape="triangle">triangle</Tag>
    <Tag shape="ribbon">ribbon</Tag>
    <Tag shape="slant-top">slant-top</Tag>
    <Tag shape="slant-bottom">slant-bottom</Tag>
  </div>
)

export { Shapes }
