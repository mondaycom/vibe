import { type ReactNode, type AriaRole } from "react";
import type React from "react";
import { type VibeComponentProps } from "@vibe/shared";
import { type TooltipProps } from "@vibe/tooltip";
import { type ChipsProps } from "@vibe/chips";
import { type SubIcon } from "@vibe/icon";

export type BaseItemSizes = "small" | "medium" | "large";
export type BaseItemDirection = "ltr" | "rtl" | "auto";

export interface BaseItemProps<Item extends Record<string, unknown>>
  extends Omit<React.HTMLAttributes<HTMLElement>, "role">,
    VibeComponentProps {
  /**
   * The HTML element to render. Defaults to "li".
   */
  component?: keyof JSX.IntrinsicElements;
  /**
   * The Size of the list item.
   */
  size?: BaseItemSizes;
  /**
   * If true, the list item is selected.
   */
  selected?: boolean;
  /**
   * If true, the dropdown is read-only and cannot be edited.
   */
  readOnly?: boolean;
  /**
   * Whether item should have highlight styling
   */
  highlighted?: boolean;
  /**
   * Determines the position of the tooltip according to the direction.
   */
  dir?: BaseItemDirection;
  /**
   * The ARIA role of the list item.
   */
  role?: AriaRole;
  /**
   * The index of the item in the list.
   */
  index?: number;
  /**
   * Custom renderer for options. The second argument carries the item's current state, so the
   * rendered content can react to keyboard highlight (e.g. show a hint for the active option).
   */
  itemRenderer?: (item: BaseItemData<Item>, state: BaseItemRenderState) => React.ReactNode;
  /**
   * The original item data that this list item represents.
   */
  item?: BaseItemData<Item>;
  /**
   * Additional props to pass to the list item element.
   */
  itemProps?: Record<string, unknown>;
}

export type BaseItemData<Item = Record<string, unknown>> = Item & {
  /**
   * The value of the list item.
   */
  value: string | number;
  /**
   * The primary text content of the list item.
   */
  label: string;
  /**
   * The start element of the list item.
   */
  startElement?: StartElement;
  /**
   * The end element of the list item.
   */
  endElement?: EndElement;
  /**
   * If true, the list item is disabled.
   */
  disabled?: boolean;
  /**
   * Props for displaying a tooltip on the list item.
   */
  tooltipProps?: Partial<TooltipProps>;
  /**
   * The color of the chip when displayed in multi-select mode.
   */
  chipColor?: ChipsProps["color"];
  /**
   * If false, the item cannot be removed in multi-select mode. Its chip is rendered read-only
   * (no remove button) and it is protected from keyboard deletion and clear-all. Defaults to true.
   */
  removable?: boolean;
  /**
   * Text exposed to assistive technology as the item's accessible description. It is rendered in a
   * hidden element referenced by aria-describedby, so it is announced once and never visible.
   */
  accessibleDescription?: string;
  /**
   * The index of the item in the list.
   */
  index?: number;
};

export interface BaseItemRenderState {
  /**
   * If true, the item is highlighted (the active option when navigating by keyboard).
   */
  highlighted: boolean;
  /**
   * If true, the item is selected.
   */
  selected: boolean;
  /**
   * If true, the item is disabled.
   */
  disabled: boolean;
}

export type SideElement =
  | { type: "avatar"; value: string; square?: boolean }
  | { type: "icon"; value: SubIcon }
  | { type: "indent" }
  | { type: "suffix"; value: string }
  | { type: "custom"; render: () => ReactNode };

export type StartElement = Extract<SideElement, { type: "avatar" | "icon" | "indent" | "custom" }>;

export type EndElement = Extract<SideElement, { type: "icon" | "suffix" | "custom" }>;
