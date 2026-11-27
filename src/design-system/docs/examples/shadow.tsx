import { Button, Callout } from "@asd14/ui"
import type { FC } from "react"

const Shadow: FC = () => (
  <>
    <div className="flex">
      <Button>Save</Button>
    </div>
    <Callout className="max-width-lg">
      The shadow sits 1 column right and half a row down.
    </Callout>
  </>
)

export { Shadow }
