import { type BaseSizes, SIZES } from "@vibe/shared";

export const DEFAULT_NUMBER_OF_COLORS_IN_LINE = 5;

export const COLOR_SIZES: Record<BaseSizes, number> = {
  [SIZES.SMALL]: 24,
  [SIZES.MEDIUM]: 32,
  [SIZES.LARGE]: 40
};

export const COLOR_PADDING = 8;
export const DIALOG_WIDTH_PADDING = 24;

export const DEFAULT_COLORS_LIST_ARIA_LABEL = "Color picker";
