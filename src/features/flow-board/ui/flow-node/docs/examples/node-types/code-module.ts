import type { NodeInputs } from "@mtnt/ui/flow-board"
import { useEffect, useState } from "react"

/** What a compute node can use, besides its inputs */
type ComputeTools = {
  /** The backend's own `fetch`. It adds the API keys, so the board never has them */
  fetch: (url: string) => Promise<Response>
}

/** What the code of a compute node exports */
type CodeModule = {
  /**
   * Gets the values of each input by its name, then by the id of the node that gave
   * them. Returns one value per output, by its name
   */
  compute: (inputs: NodeInputs, tools: ComputeTools) => unknown
  /** What the status line of the node shows, eg. `{ backend: "fetch", mode: "GET" }` */
  powerline?: { backend?: string; mode?: string }
}

const isOptionalText = (value: unknown): boolean =>
  value === undefined || typeof value === "string"

const isCodeModule = (value: object): value is CodeModule => {
  if (!("compute" in value) || typeof value.compute !== "function") return false
  if (!("powerline" in value)) return true

  const { powerline } = value
  return (
    typeof powerline === "object" &&
    powerline !== null &&
    (!("backend" in powerline) || isOptionalText(powerline.backend)) &&
    (!("mode" in powerline) || isOptionalText(powerline.mode))
  )
}

const MODULES = new Map<string, Promise<CodeModule>>()

const importCode = async (code: string): Promise<CodeModule> => {
  const url = URL.createObjectURL(new Blob([code], { type: "text/javascript" }))
  try {
    const module: unknown = await import(/* webpackIgnore: true */ url)
    if (
      typeof module !== "object" ||
      module === null ||
      !isCodeModule(module)
    ) {
      throw new TypeError(
        "Export a function `compute`, and a `powerline` of texts (optional)"
      )
    }

    return module
  } finally {
    URL.revokeObjectURL(url)
  }
}

/**
 * Import the code of a compute node, once per text. It runs the reader's own code,
 * on the reader's own page. An app asks its backend, which runs the code in a
 * sandbox.
 */
const loadCode = (code: string): Promise<CodeModule> => {
  const module = MODULES.get(code) ?? importCode(code)
  MODULES.set(code, module)

  return module
}

/** Read what the code of a node exports. Code with a mistake gives nothing */
const useCodeModule = (code: string): CodeModule | undefined => {
  const [module, setModule] = useState<CodeModule>()

  useEffect(() => {
    let isCurrent = true
    const finish = (next?: CodeModule) => {
      if (isCurrent) setModule(next)
    }
    loadCode(code).then(finish, () => {
      finish()
    })

    return () => {
      isCurrent = false
    }
  }, [code])

  return module
}

export { loadCode, useCodeModule }
export type { CodeModule, ComputeTools }
