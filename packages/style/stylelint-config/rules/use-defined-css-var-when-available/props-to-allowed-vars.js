const SPACINGS = [
  "--space-2",
  "--space-4",
  "--space-8",
  "--space-12",
  "--space-16",
  "--space-20",
  "--space-24",
  "--space-32",
  "--space-40",
  "--space-48",
  "--space-64",
  "--space-80"
];

const BORDER_RADIUSES = [
  "--border-radius-xsmall",
  "--border-radius-small",
  "--border-radius-medium",
  "--border-radius-large",
  "--border-radius-big",
  "--border-radius-xlarge",
  "--border-radius-2",
  "--border-radius-4",
  "--border-radius-8",
  "--border-radius-12",
  "--border-radius-16",
  "--border-radius-full",
  "--prompt-box-border-radius"
];

const BORDER_WIDTHS = ["--border-width"];

const BORDER_STYLES = ["--border-style"];

const FONT_SIZES = [
  // since "--font-size-10" and "--font-size-20" have the same value, we need to pick only one of them as "valid value", to allow autofix
  // "--font-size-10",
  "--font-size-20",
  "--font-size-30",
  "--font-size-40",
  "--font-size-50",
  "--font-size-60",
  "--font-size-h1",
  "--font-size-h2",
  "--font-size-h3",
  "--font-size-h4",
  "--font-size-h5",
  "--font-size-general-label",
  "--font-size-paragraph",
  "--font-size-subtext"
];

const FONT_FAMILIES = ["--font-family", "--title-font-family", "--h1-font-family"];

const FONT_WEIGHTS = ["--font-weight-very-light", "--font-weight-light", "--font-weight-normal", "--font-weight-bold"];

const FONT_LINE_HEIGHTS = [
  "--font-line-height-10",
  // since "--font-line-height-20", "--font-line-height-30" and "--font-line-height-40" have the same value, we need to pick only one of them as "valid value", to allow autofix
  // "--font-line-height-20",
  // "--font-line-height-30",
  "--font-line-height-40",
  "--font-line-height-50",
  "--font-line-height-60",
  "--font-line-height-h1",
  "--font-line-height-h2",
  "--font-line-height-h3",
  "--font-line-height-h4",
  "--font-line-height-h5",
  "--font-line-height-general-label",
  "--font-line-height-paragraph",
  "--font-line-height-subtext"
];

const ANIMATION_TIMING = [
  "--motion-timing-enter",
  "--motion-timing-exit",
  "--motion-timing-transition",
  "--motion-timing-emphasize",
  "--expand-animation-timing",
  "--motion-ease-enter",
  "--motion-ease-exit",
  "--motion-ease-transition",
  "--motion-ease-linear"
];

const ANIMATION_DURATION = [
  "--motion-productive-short",
  "--motion-productive-medium",
  "--motion-productive-long",
  "--motion-expressive-short",
  "--motion-expressive-long",
  "--motion-duration-short-20",
  "--motion-duration-short-50",
  "--motion-duration-short-70",
  "--motion-duration-short-100",
  "--motion-duration-medium-150",
  "--motion-duration-medium-200",
  "--motion-duration-long-250",
  "--motion-duration-long-300",
  "--motion-duration-soft-350",
  "--motion-duration-soft-400",
  "--motion-duration-attention-450",
  "--motion-duration-attention-500"
];

const SPACING_PROPS = [
  "padding",
  "padding-top",
  "padding-bottom",
  "padding-left",
  "padding-right",
  "padding-inline",
  "padding-inline-end",
  "padding-inline-start",
  "padding-block",
  "padding-block-end",
  "padding-block-start",

  "margin",
  "margin-top",
  "margin-bottom",
  "margin-left",
  "margin-right",
  "margin-inline",
  "margin-inline-end",
  "margin-inline-start",
  "margin-block",
  "margin-block-end",
  "margin-block-start",

  "inset",
  "inset-end",
  "inset-start"
];

const BORDER_RADIUSES_PROPS = [
  "border-radius",
  "border-top-left-radius",
  "border-top-right-radius",
  "border-bottom-left-radius",
  "border-bottom-right-radius",
  "border-start-start-radius",
  "border-start-end-radius",
  "border-end-start-radius",
  "border-end-end-radius"
];

const FONT_FAMILIES_PROPS = ["font", "font-family"];

const BORDER_WIDTHS_PROPS = ["border", "border-width"];

const BORDER_STYLES_PROPS = ["border", "border-style"];

const TIMING_FUNCTION_PROPS = ["transition", "transition-timing", "animation", "animation-timing-function"];

const DURATION_FUNCTION_PROPS = ["transition", "transition-duration", "animation", "animation-duration"];

const OPACITY_PROPS = ["opacity"];

function mapPropsToAllowedVars(propNames, allowedVars, recommended = undefined) {
  allowedVars = Array.isArray(allowedVars) ? allowedVars : [allowedVars];
  propNames = Array.isArray(propNames) ? propNames : [propNames];

  return propNames.reduce(
    (result, propName) => ({
      ...result,
      [propName]: { allowedVars, recommended }
    }),
    {}
  );
}

// List the CSS props we want to lint, and map each one to the values we would prefer to use.
// For example, let's say that the key "border-radius" is mapped to --border-radius-small and --border-radius-medium.
// This means that if --border-radius-small or --border-radius-medium can be used while linting a rule with the property "border-radius", we will show an error

const PROPS_TO_ALLOWED_VARS = {
  ...mapPropsToAllowedVars(SPACING_PROPS, SPACINGS),
  ...mapPropsToAllowedVars(BORDER_RADIUSES_PROPS, BORDER_RADIUSES, [
    "--border-radius-2",
    "--border-radius-4",
    "--border-radius-8",
    "--border-radius-12",
    "--border-radius-16"
  ]),
  ...mapPropsToAllowedVars(BORDER_WIDTHS_PROPS, BORDER_WIDTHS),
  ...mapPropsToAllowedVars(BORDER_STYLES_PROPS, BORDER_STYLES),
  ...mapPropsToAllowedVars(FONT_FAMILIES_PROPS, FONT_FAMILIES, ["--title-font-family"]),
  ...mapPropsToAllowedVars(TIMING_FUNCTION_PROPS, ANIMATION_TIMING, [
    "--expand-animation-timing",
    "--motion-ease-transition"
  ]),
  ...mapPropsToAllowedVars(DURATION_FUNCTION_PROPS, ANIMATION_DURATION, [
    "--motion-duration-short-70",
    "--motion-duration-short-100",
    "--motion-duration-medium-150",
    "--motion-duration-long-250",
    "--motion-duration-soft-400"
  ]),
  ...mapPropsToAllowedVars(OPACITY_PROPS, "--disabled-component-opacity"),
  "-webkit-font-smoothing": { allowedVars: ["--font-smoothing-webkit"] },
  "-moz-osx-font-smoothing": { allowedVars: ["--font-smoothing-moz"] }
};

module.exports = {
  PROPS_TO_ALLOWED_VARS
};
