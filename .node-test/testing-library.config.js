import { afterEach } from "node:test"
import { cleanup } from "@testing-library/react"

// node:test has no global afterEach, so Testing Library cannot register its
// cleanup on its own. A top-level afterEach in an --import file runs after
// every test of every file
afterEach(cleanup)
