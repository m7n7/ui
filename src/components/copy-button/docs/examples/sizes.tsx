import { CopyButton } from "@asd14/ui"
import type { FC } from "react"

const Sizes: FC = () => (
  <div className="stack-1">
    <CopyButton text="npm i @asd14/ui" />
    <p>
      Install it with <code>npm i @asd14/ui</code>{" "}
      <CopyButton text="npm i @asd14/ui" size="inline" />
    </p>
  </div>
)

export { Sizes }
