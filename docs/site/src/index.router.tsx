import { Example } from "@self/features/example/index.tsx"
import { HomeLayout } from "@self/layouts/home/index.tsx"
import { PageLayout } from "@self/layouts/page/index.tsx"
import HomePage from "@self/pages/home/index.mdx"
import NotFoundPage from "@self/pages/not-found/index.mdx"
import { META as NOT_FOUND_META } from "@self/pages/not-found/meta.ts"
import { ComponentHeader } from "@self/ui/component-header/index.tsx"
import { ComponentTokens } from "@self/ui/component-tokens/index.tsx"
import {
  JSDocDescription,
  JSDocExample,
  JSDocSeeAlso,
  JSDocSummary,
  JSDocThrows,
} from "@self/ui/jsdoc/index.ts"
import { MDX_COMPONENTS } from "@self/ui/mdx-components/index.ts"
import { PageHeader } from "@self/ui/page-header/index.tsx"
import {
  TSType,
  TSTypeLinkList,
  TSTypeLinks,
  TSTypeList,
  TSTypeTabs,
} from "@self/ui/ts-type/index.ts"
import { KIT_PAGES } from "@self/utils/kit-pages.ts"
import { PAGE_METAS } from "@self/utils/pages.ts"
import type { FC } from "react"
import {
  Route,
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
} from "react-router"

import { ErrorBoundary, Layout } from "./index.layout.tsx"

/*
 * A page of the kit, in a `docs/` folder under `src/`, never imports the docs
 * site: the site passes it the parts it renders
 */
const KIT_PAGE_COMPONENTS = {
  ...MDX_COMPONENTS,
  ComponentHeader,
  ComponentTokens,
  Example,
  JSDocDescription,
  JSDocExample,
  JSDocSeeAlso,
  JSDocSummary,
  JSDocThrows,
  PageHeader,
  TSType,
  TSTypeLinkList,
  TSTypeLinks,
  TSTypeList,
  TSTypeTabs,
}

// A data router, so the root layout can restore the scroll and catch errors
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route element={<Layout />} errorElement={<ErrorBoundary />}>
      {/* Entry */}
      <Route element={<HomeLayout />}>
        <Route
          path={PAGE_METAS.home.path}
          element={<HomePage components={MDX_COMPONENTS} />}
        />
      </Route>

      {/* Docs pages */}
      <Route element={<PageLayout />}>
        {KIT_PAGES.map(({ id, meta, Content }) => (
          <Route
            key={id}
            path={meta.path}
            element={<Content components={KIT_PAGE_COMPONENTS} />}
          />
        ))}
        {/* Every other path */}
        <Route
          path={NOT_FOUND_META.path}
          element={<NotFoundPage components={MDX_COMPONENTS} />}
        />
      </Route>
    </Route>
  )
)

/** Render the page of the current URL, in its layouts */
const AppRouter: FC = () => <RouterProvider router={router} />

export { AppRouter }
