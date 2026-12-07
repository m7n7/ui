import { ReadMore } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const Labels: FC = () => {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <ReadMore
      isExpanded={isExpanded}
      onChange={setIsExpanded}
      labels={{ more: "Meer tonen", less: "Minder tonen" }}>
      <p>
        De kit legt elk element op een raster van cellen, 8 pixels breed en 16
        pixels hoog. Een teken van het tekstlettertype vult één cel, en een
        regel tekst vult één rij. Ruimtes, maten en randen zijn hele cellen,
        zodat de randen van een knop, een kader en een tabel op één lijn liggen.
        Een thema bepaalt de kleuren, en een kleurschema wisselt tussen het
        donkere en het lichte palet.
      </p>
    </ReadMore>
  )
}

export { Labels }
