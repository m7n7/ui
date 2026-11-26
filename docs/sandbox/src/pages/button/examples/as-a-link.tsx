import { Button } from "@asd14/ui"
import type { FC } from "react"

const AsALink: FC = () => (
  // eslint-disable-next-line jsx-a11y/anchor-has-content -- Base UI fills the anchor with the children
  <Button variant="secondary" render={<a href="/box" />}>
    Go to Box
  </Button>
)

export { AsALink }
