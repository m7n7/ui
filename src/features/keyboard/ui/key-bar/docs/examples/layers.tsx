import { Box, Button, KeyBar, KeyboardLayer } from "@asd14/ui"
import { useState } from "react"
import type { FC } from "react"

type PickListProps = {
  items: string[]
  picked: number
  onPick: (index: number) => void
}

/** A column of items, the picked one marked with `>` */
const PickList: FC<PickListProps> = ({ items, picked, onPick }) => (
  <div className="flex flex-col items-start">
    {items.map((item, index) => (
      <Button
        // The items repeat, eg. a duplicated line
        key={index}
        variant="ghost"
        size="inline"
        onClick={() => {
          onPick(index)
        }}>
        {/* A no-break space, so the items line up under `>` */}
        {`${index === picked ? ">" : "\u00A0"} ${item}`}
      </Button>
    ))}
  </div>
)

type SectionProps = {
  /** Shows which shortcut ran */
  onRun: (text: string) => void
}

/** A list of files, in the `files` layer */
const Files: FC<SectionProps> = ({ onRun }) => {
  const [files, setFiles] = useState(["readme.md", "notes.md", "todo.md"])
  const [picked, setPicked] = useState(0)

  return (
    <KeyboardLayer
      name="files"
      shortcuts={{
        o: {
          label: "Open file",
          run: () => {
            onRun(`files: "o" opened ${files[picked] ?? "nothing"}`)
          },
        },
        d: {
          label: "Delete file",
          run: () => {
            onRun(`files: "d" deleted ${files[picked] ?? "nothing"}`)
            setFiles(files.filter((_, index) => index !== picked))
            setPicked(0)
          },
        },
      }}>
      <Box title="files">
        <PickList items={files} picked={picked} onPick={setPicked} />
      </Box>
    </KeyboardLayer>
  )
}

/** The lines of a text, in the `editor` layer */
const Editor: FC<SectionProps> = ({ onRun }) => {
  const [lines, setLines] = useState(["# Notes", "- Buy milk", "- Call Ada"])
  const [picked, setPicked] = useState(0)

  return (
    <KeyboardLayer
      name="editor"
      shortcuts={{
        d: {
          label: "Duplicate line",
          run: () => {
            onRun(`editor: "d" duplicated line ${picked + 1}`)
            setLines(lines.toSpliced(picked, 0, lines[picked] ?? ""))
          },
        },
        x: {
          label: "Delete line",
          run: () => {
            onRun(`editor: "x" deleted line ${picked + 1}`)
            setLines(lines.toSpliced(picked, 1))
            setPicked(0)
          },
        },
      }}>
      <Box title="editor">
        <PickList items={lines} picked={picked} onPick={setPicked} />
      </Box>
    </KeyboardLayer>
  )
}

const Layers: FC = () => {
  const [log, setLog] = useState("Click a file or a line, then press d")

  return (
    <div className="stack-1">
      <div className="grid grid-cols-2 gap-2">
        <Files onRun={setLog} />
        <Editor onRun={setLog} />
      </div>
      <p className="font-mono">{log}</p>
      <KeyBar />
    </div>
  )
}

export { Layers }
