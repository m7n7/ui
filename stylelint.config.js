/** @type {import("stylelint").Config} */
export default {
  ignoreFiles: ["src/design-system/**"],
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
    "declaration-property-value-allowed-list": {
      "border-radius": [
        "/^var\\(--asd14-(radius-(none|sm)|surface-radius|box-radius)\\)$/",
      ],
      "font-size": ["/^var\\(--asd14-font-size-(mono|mono-double|code)\\)$/"],
      "line-height": [
        "/^var\\(--asd14-unit-row\\)$/",
        "/^calc\\(\\d+ \\* var\\(--asd14-unit-row\\)\\)$/",
      ],
      "opacity": ["0", "1"],
      "transition": [
        "none",
        "/^var\\(--asd14-transition-(fast|normal|slow)\\)$/",
      ],
      "transition-property": [
        "/^(color|background-color|border-color|transform|translate)(, (color|background-color|border-color|transform|translate))*$/",
      ],
    },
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
