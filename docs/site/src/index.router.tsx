import { Example } from "@self/features/example/index.tsx"
import { HomeLayout } from "@self/layouts/home/index.tsx"
import { PageLayout } from "@self/layouts/page/index.tsx"
import GridPage from "@self/pages/grid/index.mdx"
import HomePage from "@self/pages/home/index.mdx"
import IconsPage from "@self/pages/icons/index.mdx"
import NotFoundPage from "@self/pages/not-found/index.mdx"
import { META as NOT_FOUND_META } from "@self/pages/not-found/meta.ts"
import ProsePage from "@self/pages/prose/index.mdx"
import ResponsivenessPage from "@self/pages/responsiveness/index.mdx"
import ThemesPage from "@self/pages/themes/index.mdx"
import TokensPage from "@self/pages/tokens/index.mdx"
import TypePage from "@self/pages/type/index.mdx"
import { ComponentHeader } from "@self/ui/component-header/index.tsx"
import { ComponentTokens } from "@self/ui/component-tokens/index.tsx"
import { MDX_COMPONENTS } from "@self/ui/mdx-components/index.ts"
import { COMPONENT_PAGES } from "@self/utils/component-pages.ts"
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
 * A component's page, in `src/components/<name>/docs/`, never imports the docs
 * site: the site passes it the parts it renders
 */
const COMPONENT_PAGE_COMPONENTS = {
  ...MDX_COMPONENTS,
  ComponentHeader,
  ComponentTokens,
  Example,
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
        <Route
          path={PAGE_METAS.grid.path}
          element={<GridPage components={MDX_COMPONENTS} />}
        />
        <Route
          path={PAGE_METAS.icons.path}
          element={<IconsPage components={MDX_COMPONENTS} />}
        />
        <Route
          path={PAGE_METAS.prose.path}
          element={<ProsePage components={MDX_COMPONENTS} />}
        />
        <Route
          path={PAGE_METAS.responsiveness.path}
          element={<ResponsivenessPage components={MDX_COMPONENTS} />}
        />
        <Route
          path={PAGE_METAS.themes.path}
          element={<ThemesPage components={MDX_COMPONENTS} />}
        />
        <Route
          path={PAGE_METAS.tokens.path}
          element={<TokensPage components={MDX_COMPONENTS} />}
        />
        <Route
          path={PAGE_METAS.type.path}
          element={<TypePage components={MDX_COMPONENTS} />}
        />

        {COMPONENT_PAGES.map(({ id, meta, Content }) => (
          <Route
            key={id}
            path={meta.path}
            element={<Content components={COMPONENT_PAGE_COMPONENTS} />}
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
