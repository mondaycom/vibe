import { type ReactElement } from "react";
import { type VibeComponentProps } from "@vibe/shared";

export interface BaseListGroupProps extends VibeComponentProps {
  /**
   * The visible title of the group. It is rendered as a non-focusable label and becomes the group's accessible name.
   */
  title: string;
  /**
   * The items inside the group. They take part in the parent BaseList's keyboard navigation.
   */
  children?: ReactElement | ReactElement[];
  /**
   * The HTML element used for the group. Set automatically by the parent BaseList.
   */
  component?: string;
}
