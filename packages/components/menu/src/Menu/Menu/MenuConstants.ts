import { type ReactElement } from "react";

export type CloseMenuOption = {
  propagate?: boolean;
};

/**
 * Marks the root of a submenu that was portaled out of its parent menu. A portaled submenu is no
 * longer a DOM descendant of the menu that owns it, so ancestor menus match on this attribute to
 * keep treating it as logically inside them for click-outside and focus-within purposes.
 */
export const PORTALED_SUB_MENU_ATTRIBUTE = "data-vibe-portaled-submenu";
export const PORTALED_SUB_MENU_SELECTOR = `[${PORTALED_SUB_MENU_ATTRIBUTE}]`;

export type MenuChild = ReactElement & {
  type?: {
    isSelectable?: boolean;
    isMenuChild?: boolean;
    isMenu?: boolean;
    supportFocusOnMount?: boolean;
  };
};
