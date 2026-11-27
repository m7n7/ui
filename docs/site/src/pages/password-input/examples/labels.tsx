import { PasswordInput } from "@asd14/ui"
import type { FC } from "react"

const Labels: FC = () => (
  <div className="max-width-sm">
    <PasswordInput
      aria-label="Wachtwoord"
      labels={{ toggle: "Toon wachtwoord" }}
    />
  </div>
)

export { Labels }
