const VALUE_ALLOWED_LIST = {
  "border-radius": [
    "/^var\\(--asd14-(radius-(none|sm)|surface-radius|frame-radius)\\)$/",
  ],
  "font-size": ["/^var\\(--asd14-font-size-(mono|mono-double|code)\\)$/"],
  "line-height": [
    "/^var\\(--asd14-unit-row\\)$/",
    "/^calc\\(\\d+ \\* var\\(--asd14-unit-row\\)\\)$/",
  ],
  "opacity": ["0", "1", "var(--asd14-shadow-opacity)"],
  "transition": ["none", "/^var\\(--asd14-transition-(fast|normal|slow)\\)$/"],
  "transition-property": [
    "/^(color|background-color|border-color|transform|translate)(, (color|background-color|border-color|transform|translate))*$/",
  ],
}

/** @type {import("stylelint").Config} */
export default {
  ignoreFiles: ["src/design-system/**"],
  overrides: [
    {
      // A kit module composes another module, never a utility: a utility on
      // a kit element then comes only from the caller, and wins, see
      // docs/decisions/10. `shadow` and `pxb-*` draw through `::after` and
      // `clip-path`, which no module sets
      files: ["src/components/**/*.module.css", "src/features/**/*.module.css"],
      rules: {
        "declaration-property-value-allowed-list": {
          ...VALUE_ALLOWED_LIST,
          composes: [
            "/^(?!.*from global)/",
            "/^(shadow|pxb-[\\w-]+)( (shadow|pxb-[\\w-]+))* from global$/",
          ],
        },
      },
    },
    {
      // A component's docs are app code, as the docs site is: their modules
      // may compose any utility
      files: ["src/**/docs/**/*.module.css"],
      rules: {
        "declaration-property-value-allowed-list": VALUE_ALLOWED_LIST,
      },
    },
  ],
  rules: {
    "color-no-hex": true,
    "function-disallowed-list": [
      "rgb",
      "rgba",
      "hsl",
      "hsla",
      "linear-gradient",
      "radial-gradient",
      "conic-gradient",
      "blur",
    ],
    "property-disallowed-list": ["box-shadow", "letter-spacing", "font"],
    "declaration-property-value-allowed-list": VALUE_ALLOWED_LIST,
    "declaration-property-value-disallowed-list": {
      "justify-content": ["space-between"],
    },
    "declaration-property-unit-allowed-list": {
      // A space comes from the grid tokens, so it takes no unit
      "/^(padding|margin)/": [],
      "/gap$/": [],
      // A size is whole cells from the tokens, or a share of its parent or of
      // the viewport
      "/^(min-|max-)?(width|height|inline-size|block-size)$/": [
        "%",
        "dvh",
        "dvw",
        "vh",
        "vw",
      ],
    },
  },
}
