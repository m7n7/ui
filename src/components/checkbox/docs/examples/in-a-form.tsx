import { Button, Checkbox, Form, FormActions } from "@asd14/ui"
import { useCallback, useState } from "react"
import type { FC } from "react"

const InAForm: FC = () => {
  const [isAccepted, setIsAccepted] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = useCallback((isChecked: boolean) => {
    setIsAccepted(isChecked)
    setIsSubmitted(false)
  }, [])

  const handleSubmit = useCallback(() => {
    setIsSubmitted(true)
  }, [])

  return (
    <Form className="max-width-sm" onFormSubmit={handleSubmit}>
      <Checkbox
        name="terms"
        value="accepted"
        required={true}
        isChecked={isAccepted}
        onChange={handleChange}>
        I accept the terms
      </Checkbox>
      <FormActions>
        <Button type="submit">Submit</Button>
      </FormActions>
      {isSubmitted && <p role="status">Submitted</p>}
    </Form>
  )
}

export { InAForm }
