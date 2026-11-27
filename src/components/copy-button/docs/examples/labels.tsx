import { CopyButton } from "@asd14/ui"
import type { FC } from "react"

const Labels: FC = () => (
  <CopyButton
    text="npm i @asd14/ui"
    labels={{ copy: "Kopiëren", copied: "Gekopieerd" }}
  />
)

export { Labels }
