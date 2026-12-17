import { contentColors } from "./colors-vars-map";
import { type ColorStyle, type ElementAllowedColor } from "../types/Colors";

export const ColorUtils = {
  contentColors,
  getMondayColorAsStyle: (color: string, mode: ColorStyle = "regular", withVar = true) => {
    return `${withVar ? "var(" : ""}--color-${color}${mode !== "regular" ? `-${mode}` : ""}${withVar ? ")" : ""}`;
  }
};

/**
 * Element fills where white (`--text-color-on-primary`) fails WCAG 4.5:1 against the
 * light-theme content-colour hexes. Use fixed dark text on these fills instead.
 */
export const elementColorsRequiringDarkText = [
  "done-green",
  "bright-green",
  "saladish",
  "egg_yolk",
  "working_orange",
  "dark-orange",
  "peach",
  "sunset",
  "lipstick",
  "bubble",
  "bright-blue",
  "aquamarine",
  "chili-blue",
  "river",
  "winter",
  "explosive",
  "orchid",
  "tan",
  "sky",
  "coffee",
  "lavender",
  "steel",
  "lilac",
  "warning",
  "neutral"
] as const satisfies ReadonlyArray<ElementAllowedColor>;

const elementColorsRequiringDarkTextSet = new Set<string>(elementColorsRequiringDarkText);

/**
 * Contrasting text colour for Avatar (and similar) content on an element fill.
 * Pale fills → `--fixed-dark-color`; dark / strong fills → `--text-color-on-primary`.
 */
export function getContrastingTextColorForElementColor(color: ElementAllowedColor): string {
  if (elementColorsRequiringDarkTextSet.has(color)) {
    return "var(--fixed-dark-color)";
  }
  return "var(--text-color-on-primary)";
}
