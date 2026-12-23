import React from "react";
import { ComponentDefaultTestId, getTestId } from "@vibe/shared";
import cx from "classnames";
import { Divider } from "@vibe/divider";
import { type MenuDividerProps } from "./MenuDivider.types";
import styles from "./MenuDivider.module.scss";

const MenuDivider = ({ className, id, menuRef, "data-testid": dataTestId }: MenuDividerProps) => {
  const divider = (
    <Divider
      className={cx(styles.menuChildDivider, className)}
      data-testid={dataTestId || getTestId(ComponentDefaultTestId.MENU_DIVIDER, id)}
    />
  );

  // Rendered by Menu, the divider sits inside its ul, which may only contain li elements.
  if (!menuRef) return divider;

  return (
    <li className={styles.menuChildDividerListItem} role="presentation">
      {divider}
    </li>
  );
};

Object.assign(MenuDivider, {
  isMenuChild: true
});

export default MenuDivider;
