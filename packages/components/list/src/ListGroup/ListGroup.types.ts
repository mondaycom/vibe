import { type ReactElement } from "react";
import { type VibeComponentProps } from "@vibe/shared";
import { type ListItemProps } from "../ListItem/ListItem";
import { type ListItemElement } from "../ListItem/ListItem.types";

export interface ListGroupProps extends VibeComponentProps {
  /**
   * The visible title of the group. It is rendered as a non-focusable label and becomes the group's accessible name.
   */
  title: string;
  /**
   * The list items inside the group. They take part in the parent List's keyboard navigation.
   */
  children?: ReactElement<ListItemProps> | ReactElement<ListItemProps>[];
  /**
   * The HTML element used for the group. Set automatically by the parent List.
   */
  component?: ListItemElement;
}
