import packageSource from "../../../../package.json?raw"

type PackageJson = {
  name: string
  description: string
  version: string
  license: string
  repository: { url: string }
  peerDependencies: Record<string, string>
}

/**
 * Turn the `repository.url` of `package.json` into the URL of its web page.
 *
 * @example
 * toWebUrl("git+https://github.com/asd-xiv/gruvbox-react.git")
 * // => "https://github.com/asd-xiv/gruvbox-react"
 */
const toWebUrl = (repositoryUrl: string) =>
  repositoryUrl.replace(/^git\+/, "").replace(/\.git$/, "")

const PACKAGE_JSON = JSON.parse(packageSource) as PackageJson

/**
 * The facts of the kit the title blocks show, read from its `package.json`
 * once
 */
const PACKAGE = {
  /** The name to install, eg. "@asd14/ui" */
  name: PACKAGE_JSON.name,
  description: PACKAGE_JSON.description,
  version: PACKAGE_JSON.version,
  license: PACKAGE_JSON.license,
  /** The web page of the repository */
  sourceUrl: toWebUrl(PACKAGE_JSON.repository.url),
  /** Each peer dependency with its range, eg. "react ^19" */
  peers: Object.entries(PACKAGE_JSON.peerDependencies).map(
    ([peerName, range]) => `${peerName} ${range}`
  ),
} as const

export { PACKAGE }
