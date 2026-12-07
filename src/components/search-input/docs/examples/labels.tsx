import { SearchInput } from "@asd14/ui"
import type { FC } from "react"

const Labels: FC = () => (
  <div className="max-width-sm">
    <SearchInput
      aria-label="Zoeken"
      defaultValue="raster"
      labels={{ clear: "Zoekopdracht wissen" }}
    />
  </div>
)

export { Labels }
