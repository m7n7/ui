import { CopyButton } from "@mtnt/ui"
import type { FC } from "react"

const Sizes: FC = () => (
  <div className="stack-1">
    <CopyButton text="npm i @mtnt/ui" />
    <p>
      Install it with <code>npm i @mtnt/ui</code>{" "}
      <CopyButton text="npm i @mtnt/ui" size="inline" />
    </p>
  </div>
)

export { Sizes }
