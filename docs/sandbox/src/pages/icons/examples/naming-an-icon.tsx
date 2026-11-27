import { AlertIcon, CheckIcon } from "@asd14/ui"
import type { FC } from "react"

const NamingAnIcon: FC = () => (
  <p className="font-mono">
    The build passed <CheckIcon aria-label="passed" /> with one warning{" "}
    <AlertIcon aria-label="warning" /> in the log.
  </p>
)

export { NamingAnIcon }
