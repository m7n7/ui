import { Button, TextInput } from "@asd14/ui"
import { useMergedRef } from "@asd14/ui/hooks"
import { useRef } from "react"
import type { FC, Ref } from "react"

type NameInputProps = { ref?: Ref<HTMLInputElement> }

// Its own ref empties the field, the parent's focuses it
const NameInput: FC<NameInputProps> = ({ ref }) => {
  const inputRef = useRef<HTMLInputElement>(null)
  const mergedRef = useMergedRef(inputRef, ref) // [!code highlight]

  return (
    <div className="flex gap-1">
      <TextInput ref={mergedRef} aria-label="Name" defaultValue="Ada" />
      <Button
        onClick={() => {
          if (inputRef.current !== null) inputRef.current.value = ""
        }}>
        Empty
      </Button>
    </div>
  )
}

const ParentRef: FC = () => {
  const nameRef = useRef<HTMLInputElement>(null)

  return (
    <div className="stack-1">
      <NameInput ref={nameRef} />
      <Button onClick={() => nameRef.current?.focus()}>
        Focus from the parent
      </Button>
      <NameInput />
    </div>
  )
}

export { ParentRef }
