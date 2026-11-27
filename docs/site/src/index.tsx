import { Agentation } from "agentation"
import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

import { AppRouter } from "./index.router.tsx"

const root = document.querySelector("#root")

if (!root) {
  throw new Error("index.html has no #root element")
}

// Webpack writes NODE_ENV into the bundle at build time. A production build
// removes this branch, and the Agentation toolbar with it
createRoot(root).render(
  <StrictMode>
    {process.env["NODE_ENV"] === "development" ? (
      <>
        {/*
         * Agentation finds React by this attribute. #root has no fiber
         * (agentation#225)
         */}
        {/* eslint-disable-next-line react/forbid-dom-props -- the wrapper is a workaround for agentation#225 */}
        <div data-reactroot="" style={{ display: "contents" }}>
          <AppRouter />
        </div>
        <Agentation endpoint={process.env["AGENTATION_ENDPOINT"]} />
      </>
    ) : (
      <AppRouter />
    )}
  </StrictMode>
)
