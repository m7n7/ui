import {
  Box,
  Button,
  Link,
  Popover,
  ReadMore,
  Spinner,
  WikipediaIcon,
} from "@asd14/ui"
import { useEffect, useState } from "react"
import type { FC } from "react"

type Summary = { extract: string; url: string }

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null

// Wikipedia's summary: the text, and the page it comes from
const toSummary = (json: unknown): Summary | undefined => {
  const extract = isRecord(json) ? json["extract"] : undefined
  const urls = isRecord(json) ? json["content_urls"] : undefined
  const desktop = isRecord(urls) ? urls["desktop"] : undefined
  const page = isRecord(desktop) ? desktop["page"] : undefined

  return typeof extract === "string" && typeof page === "string"
    ? { extract, url: page }
    : undefined
}

// Mounts when the popover opens, so it fetches on the first hover
const WikipediaSummary: FC<{ title: string }> = ({ title }) => {
  const [summary, setSummary] = useState<Summary | "loading" | "failed">(
    "loading"
  )
  const [isExpanded, setIsExpanded] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${title}`, {
      signal: controller.signal,
    })
      .then(response => response.json())
      .then((json: unknown) => {
        setSummary(toSummary(json) ?? "failed")
      })
      .catch(() => {
        if (!controller.signal.aborted) setSummary("failed")
      })

    return () => {
      controller.abort()
    }
  }, [title])

  return (
    <Box
      title={
        <>
          <WikipediaIcon /> Dictionary
        </>
      }
      titleVariant="legend"
      hasShadow={true}
      isScrollable={true}
      footer={
        typeof summary === "object" ? (
          <Link href={summary.url}>Wikipedia</Link>
        ) : undefined
      }>
      {summary === "loading" ? (
        <p>
          <Spinner aria-label="Loading the definition" /> Loading…
        </p>
      ) : summary === "failed" ? (
        <p>Wikipedia did not answer.</p>
      ) : (
        <ReadMore maxLines={3} isExpanded={isExpanded} onChange={setIsExpanded}>
          <p>{summary.extract}</p>
        </ReadMore>
      )}
    </Box>
  )
}

const WordDefinition: FC = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <p>
      The editor stores one{" "}
      <Popover
        aria-label="Ontology"
        shouldOpenOnHover={true}
        isOpen={isOpen}
        onChange={setIsOpen}
        trigger={
          <Button variant="link" size="inline">
            ontology
          </Button>
        }>
        <WikipediaSummary title="Ontology" />
      </Popover>{" "}
      per project.
    </p>
  )
}

export { WordDefinition }
