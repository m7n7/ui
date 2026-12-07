import { CopyButton } from "@mtnt/ui"
import type { FC } from "react"

const Labels: FC = () => (
  <CopyButton
    text="npm i @mtnt/ui"
    labels={{ copy: "Kopiëren", copied: "Gekopieerd" }}
  />
)

export { Labels }
