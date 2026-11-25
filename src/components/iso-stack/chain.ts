type ChainLink = {
  from: string
  to: string
}

type FindIsoChainFn = (
  links: readonly ChainLink[],
  start: string
) => Set<string>

/**
 * Find every target that a link path joins to `start`, up and down, and
 * `start` itself.
 *
 * @example
 * findIsoChain([{ from: "a", to: "b" }, { from: "c", to: "b" }], "a")
 * // => Set { "a", "b", "c" }
 */
const findIsoChain: FindIsoChainFn = (links, start) => {
  const chain = new Set([start])
  const queue = [start]

  while (queue.length !== 0) {
    const target = queue.pop()

    for (const link of links) {
      const other =
        link.from === target
          ? link.to
          : link.to === target
            ? link.from
            : undefined

      if (other !== undefined && !chain.has(other)) {
        chain.add(other)
        queue.push(other)
      }
    }
  }

  return chain
}

export { findIsoChain }
export type { ChainLink, FindIsoChainFn }
