import { Callout, ThemeProvider } from "@asd14/ui"
import { PagePickerProvider } from "@self/features/page-picker/index.ts"
import { SettingsProvider } from "@self/features/settings/index.ts"
import type { FC, ReactNode } from "react"
import {
  Link,
  Outlet,
  ScrollRestoration,
  isRouteErrorResponse,
  useRouteError,
} from "react-router"

import css from "./index.layout.module.css"
import { PAGE_METAS } from "./index.pages.ts"

type ProvidersProps = {
  children: ReactNode
}

/**
 * The providers every route shares: the theme and its fonts, the settings of
 * the sandbox, and the pages the page picker lists.
 */
const Providers: FC<ProvidersProps> = ({ children }) => (
  <ThemeProvider className={css["canvas"]}>
    <SettingsProvider>
      <PagePickerProvider pages={PAGE_METAS}>{children}</PagePickerProvider>
    </SettingsProvider>
  </ThemeProvider>
)

/**
 * The root of every route: the providers, then the layout of the current
 * route, in a column in the middle of the page. A new page starts at its top,
 * and Back restores the scroll of the last one.
 */
const Layout: FC = () => (
  <Providers>
    <div className={css["frame"]}>
      <Outlet />
    </div>
    <ScrollRestoration />
  </Providers>
)

/**
 * Read a message out of what a route threw: an `Error`, a response, or any
 * other value.
 *
 * @example
 * formatError(new Error("No page"))
 * // => "No page"
 */
const formatError = (error: unknown): string => {
  if (isRouteErrorResponse(error)) {
    return `${error.status} ${error.statusText}`
  }

  return error instanceof Error ? error.message : String(error)
}

/**
 * Replace the root layout when a route throws: the error's message in a
 * caution callout, and a link home. It renders its own providers, since the
 * root layout's are gone.
 */
const ErrorBoundary: FC = () => {
  const error = useRouteError()

  return (
    <Providers>
      <main className={css["frame"]}>
        <Callout variant="caution" title="The page failed">
          <p className="m-0">{formatError(error)}</p>
        </Callout>
        <p className="m-0">
          <Link to="/">Go to the home page</Link>
        </p>
      </main>
    </Providers>
  )
}

export { ErrorBoundary, Layout }
