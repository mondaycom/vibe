import type React from "react";
import { type VibeComponentProps } from "@vibe/shared";

export interface MenuDividerProps extends VibeComponentProps {
  /**
   * Set by Menu when it renders the divider. Inside a Menu the divider is wrapped in an `li` with
   * `role="presentation"`, so Menu's `ul[role="menu"]` only contains list items.
   */
  menuRef?: React.RefObject<HTMLElement>;
}
