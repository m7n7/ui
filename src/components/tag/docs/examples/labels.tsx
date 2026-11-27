import { Tag } from "@asd14/ui"
import type { FC } from "react"

const Labels: FC = () => (
  <div className="flex items-center gap-1 font-mono">
    <Tag>tsx</Tag>
    <span>save.tsx</span>
    <Tag>beta</Tag>
    <Tag>v4.0.0</Tag>
  </div>
)

export { Labels }
