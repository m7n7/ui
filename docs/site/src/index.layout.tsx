import { Callout, KeyBar, KeyboardProvider, ThemeProvider } from "@asd14/ui"
import { NavigationProvider } from "@self/features/navigation/index.ts"
import {
  SettingsProvider,
  useAreLayersShown,
} from "@self/features/settings/index.ts"
import { PAGE_METAS } from "@self/utils/pages.ts"
import type { FC, ReactNode } from "react"
import {
  Link,
  Outlet,
  ScrollRestoration,
  isRouteErrorResponse,
  useRouteError,
} from "react-router"

import css from "./index.layout.module.css"

type ProvidersProps = {
  children: ReactNode
}

/**
 * The providers every route shares: the theme and its fonts, the keyboard
 * layers, the settings of the docs site, and the pages the sidebar and the
 * palette list. The key bar ends every page.
 */
const Providers: FC<ProvidersProps> = ({ children }) => {
  // The setting lives in localStorage, so this read and the checkbox's agree
  const [areLayersShown] = useAreLayersShown()

  return (
    <ThemeProvider className={css["canvas"]}>
      <KeyboardProvider areLayersVisible={areLayersShown}>
        <SettingsProvider>
          <NavigationProvider pages={PAGE_METAS}>
            {children}
            <KeyBar className={css["keys"]} />
          </NavigationProvider>
        </SettingsProvider>
      </KeyboardProvider>
    </ThemeProvider>
  )
}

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
          <p>{formatError(error)}</p>
        </Callout>
        <p>
          <Link to="/">Go to the home page</Link>
        </p>
      </main>
    </Providers>
  )
}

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

export { ErrorBoundary, Layout }
