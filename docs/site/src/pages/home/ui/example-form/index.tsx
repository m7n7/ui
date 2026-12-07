import {
  Button,
  Checkbox,
  Combobox,
  TextInput,
  Label,
  Radio,
  RadioGroup,
  Textarea,
} from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

/**
 * A form with one of each control. It holds the state of each control
 * that is no native field: the Combobox, the RadioGroup and the Checkboxes.
 *
 * @example
 * <ExampleForm />
 */
const ExampleForm: FC = () => {
  const [font, setFont] = useState<string | undefined>("jetbrains-mono")
  const [scheme, setScheme] = useState<string | undefined>("system")
  const [isShadowCast, setIsShadowCast] = useState(true)
  const [isGridDrawn, setIsGridDrawn] = useState(false)
  const [areCornersRound, setAreCornersRound] = useState(false)

  return (
    <form
      className="stack-2"
      onSubmit={event => {
        event.preventDefault()
      }}>
      <div className="grid grid-cols-2 gap-2">
        <div className="stack-1">
          <Label htmlFor="home-name">Name</Label>
          <TextInput id="home-name" placeholder="@asd14/ui" />
        </div>
        <div className="stack-1">
          <Label htmlFor="home-version">Version</Label>
          <TextInput id="home-version" defaultValue="1.0.0" isInvalid={true} />
        </div>
      </div>
      <div className="stack-1">
        <Label htmlFor="home-comment">Comment</Label>
        <Textarea
          id="home-comment"
          rows={3}
          defaultValue="Three rows of text, and half a row above and below them."
        />
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="stack-1">
          <Label htmlFor="home-font">Text font</Label>
          <Combobox
            id="home-font"
            groups={[
              {
                items: [
                  { value: "jetbrains-mono", label: "JetBrains Mono" },
                  { value: "fira-code", label: "Fira Code" },
                  { value: "gohu", label: "Gohu" },
                ],
              },
            ]}
            value={font}
            onChange={setFont}
          />
        </div>
        <RadioGroup label="Color scheme" value={scheme} onChange={setScheme}>
          <Radio value="dark">Dark</Radio>
          <Radio value="light">Light</Radio>
          <Radio value="system">System</Radio>
        </RadioGroup>
      </div>
      <div className="stack-1">
        <Checkbox isChecked={isShadowCast} onChange={setIsShadowCast}>
          Cast the shadow
        </Checkbox>
        <Checkbox isChecked={isGridDrawn} onChange={setIsGridDrawn}>
          Draw the grid
        </Checkbox>
        <Checkbox
          isChecked={areCornersRound}
          onChange={setAreCornersRound}
          disabled={true}>
          Round the corners
        </Checkbox>
      </div>
      <div className="flex flex-wrap items-start gap-2">
        <Button type="submit">Save</Button>
        <Button variant="secondary">Preview</Button>
        <Button variant="secondary">Cancel</Button>
        <Button variant="ghost">Reset</Button>
        <Button tone="error">Delete</Button>
        <Button variant="link">Help</Button>
      </div>
    </form>
  )
}

export { ExampleForm }
