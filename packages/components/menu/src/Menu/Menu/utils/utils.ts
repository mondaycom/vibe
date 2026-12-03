import { type ReactElement } from "react";
import { type MenuChild } from "../MenuConstants";

export function isMenuChildSelectable(child: MenuChild, shouldFocusDisabledItems = false): boolean {
  return !!child.type.isSelectable && (shouldFocusDisabledItems || !child.props.disabled);
}

export const generateMenuItemId = (menuId: string, child: ReactElement, index: number) => {
  return (child.props as { id: string }).id || `${menuId}-item-${index}`;
};
