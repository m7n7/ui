import { Link } from "@asd14/ui"
import type { FC } from "react"

const Labels: FC = () => (
  <p>
    Lees de{" "}
    <Link
      href="https://base-ui.com"
      labels={{ newTab: "Opent in een nieuw tabblad" }}>
      documentatie van Base UI
    </Link>
    .
  </p>
)

export { Labels }
