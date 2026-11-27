import type { FC } from "react"

const Spacing: FC = () => (
  <div className="stack-2">
    <div className="flex items-start gap-2">
      <div className="p-1 bg-primary">p-1</div>
      <div className="p-2 bg-primary">p-2</div>
      <div className="py-1 px-2 bg-primary">py-1 px-2</div>
    </div>
    <div className="flex items-start gap-1">
      <div className="bg-primary">one</div>
      <div className="bg-primary">two</div>
      <div className="bg-primary">three</div>
    </div>
    <div className="flex flex-col items-start gap-1">
      <div className="bg-primary">one</div>
      <div className="bg-primary">two</div>
      <div className="bg-primary">three</div>
    </div>
  </div>
)

export { Spacing }
