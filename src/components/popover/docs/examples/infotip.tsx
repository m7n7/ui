import { Infotip } from "@mtnt/ui"
import type { FC } from "react"

const InfotipExample: FC = () => (
  <p>
    <code>--mtnt-xl-up</code>{" "}
    <Infotip aria-label="About xl">
      <code>xl</code> has <code>-up</code> only, because no breakpoint follows
      it.
    </Infotip>
  </p>
)

export { InfotipExample }
