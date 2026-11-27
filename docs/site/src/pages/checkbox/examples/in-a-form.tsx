import { Button, Checkbox } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

const InAForm: FC = () => {
  const [submitted, setSubmitted] = useState("nothing yet")

  return (
    <form
      className="flex flex-col items-start stack-1"
      onSubmit={event => {
        event.preventDefault()
        const terms = new FormData(event.currentTarget).get("terms")

        setSubmitted(typeof terms === "string" ? `terms=${terms}` : "nothing")
      }}>
      <Checkbox name="terms" value="accepted" required={true}>
        I accept the terms
      </Checkbox>
      <Button type="submit">Submit</Button>
      <span>{`Submitted ${submitted}`}</span>
    </form>
  )
}

export { InAForm }
