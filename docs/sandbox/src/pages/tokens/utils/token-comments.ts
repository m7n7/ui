import { findTokenComments } from "./find-token-comments.ts"
import semanticSource from "../../../../../../src/design-system/2_tokens/semantic.css?raw"

/** The comment above each token of `semantic.css`, by token name */
const TOKEN_COMMENTS = findTokenComments(semanticSource)

export { TOKEN_COMMENTS }
