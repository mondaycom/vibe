import React from "react";
import cx from "classnames";
import { DialogContentContainer } from "@vibe/dialog";
import { useDropdownContext } from "../../context/DropdownContext";
import { type BaseItemData } from "@vibe/base-list";
import MenuList from "./MenuList";
import MenuSearch from "../MenuSearch/MenuSearch";
import styles from "./Menu.module.scss";

const Menu = <Item extends BaseItemData<Record<string, unknown>>>() => {
  const {
    isOpen,
    menuWrapperClassName,
    searchInMenu,
    getMenuProps,
    getLabelProps,
    label,
    "aria-label": ariaLabel,
    inputAriaLabel,
    menuAriaLabel
  } = useDropdownContext<Item>();

  if (!searchInMenu) {
    return (
      <DialogContentContainer
        className={cx({ [styles.menuVisible]: isOpen, [styles.menuHidden]: !isOpen }, menuWrapperClassName)}
        style={!isOpen ? { padding: 0 } : undefined}
      >
        <MenuList<Item> />
      </DialogContentContainer>
    );
  }

  const unlabelledName = label ? undefined : ariaLabel || inputAriaLabel;
  const { ref: menuRef, ...listboxProps } = getMenuProps({ "aria-label": menuAriaLabel || unlabelledName });

  return (
    <DialogContentContainer
      role={null}
      className={cx({ [styles.menuVisible]: isOpen, [styles.menuHidden]: !isOpen }, menuWrapperClassName)}
      style={!isOpen ? { padding: 0 } : undefined}
    >
      <div
        ref={menuRef}
        role="dialog"
        aria-labelledby={label ? getLabelProps().id : undefined}
        aria-label={label ? undefined : ariaLabel || menuAriaLabel || inputAriaLabel}
        className={cx(styles.searchMenu, { [styles.closed]: !isOpen })}
      >
        <div className={styles.menuSearch}>
          <MenuSearch />
        </div>
        <MenuList<Item> listboxProps={listboxProps} />
      </div>
    </DialogContentContainer>
  );
};

export default Menu;
