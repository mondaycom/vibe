import cx from "classnames";
import React, { forwardRef, type ReactElement, useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  SIZES,
  useMergeRef,
  useIsomorphicLayoutEffect,
  getStyle,
  getTestId,
  ComponentDefaultTestId,
  ComponentVibeId,
  PORTALED_SUB_MENU_SELECTOR,
  type ElementContent,
  type VibeComponentProps
} from "@vibe/shared";
import { useClickOutside, usePrevious } from "@vibe/hooks";
import useSubMenuIndex from "./hooks/useSubMenuIndex";
import useOnCloseMenu from "./hooks/useOnCloseMenu";
import useCloseMenuOnKeyEvent from "./hooks/useCloseMenuOnKeyEvent";
import useMenuKeyboardNavigation from "./hooks/useMenuKeyboardNavigation";
import useMouseLeave from "./hooks/useMouseLeave";
import { useAdjacentSelectableMenuIndex } from "./hooks/useAdjacentSelectableMenuIndex";
import { useFocusWithin } from "../hooks/useFocusWithin";
import { useFocusOnMount } from "./hooks/useFocusOnMount";
import { useMenuId } from "./hooks/useMenuId";
import { type CloseMenuOption, type MenuChild } from "./MenuConstants";
import { generateMenuItemId } from "./utils/utils";
import styles from "./Menu.module.scss";

export interface MenuProps extends VibeComponentProps {
  /**
   * Size of the menu.
   */
  size?: (typeof SIZES)[keyof typeof SIZES];
  /**
   * The tab index of the menu.
   */
  tabIndex?: number;
  /**
   * ARIA label for accessibility.
   */
  "aria-label"?: string;
  /**
   * ARIA description ID.
   */
  "aria-describedby"?: string;
  /**
   * If true, the menu will automatically focus on mount.
   */
  focusOnMount?: boolean;
  /**
   * Callback when a menu item gains focus.
   */
  onItemFocus?: (index: number) => void;
  /**
   * Controls the visibility of the menu.
   */
  isVisible?: boolean;
  /**
   * Callback triggered when the menu closes.
   */
  onClose?: (option: CloseMenuOption) => void;
  /**
   * Index of the focused menu item.
   */
  focusItemIndex?: number;
  /**
   * If true, this menu is a submenu.
   */
  isSubMenu?: boolean;
  /**
   * If true, event listeners will be attached to the document.
   */
  useDocumentEventListeners?: boolean;
  /**
   * Index of the item that should be focused when the menu mounts.
   */
  focusItemIndexOnMount?: number;
  /**
   * If true, enables scrolling within the menu.
   */
  shouldScrollMenu?: boolean;
  /**
   * The menu items.
   */
  children?: ElementContent;
}

const PORTALED_SUB_MENU_SELECTORS = [PORTALED_SUB_MENU_SELECTOR];

const Menu = forwardRef(
  (
    {
      id,
      className,
      size = SIZES.MEDIUM,
      tabIndex = 0,
      "aria-label": ariaLabelProp,
      "aria-describedby": ariaDescribedBy,
      children: originalChildren,
      isVisible = true,
      onClose,
      onItemFocus,
      focusOnMount = false,
      focusItemIndex = -1,
      focusItemIndexOnMount = -1,
      isSubMenu = false,
      useDocumentEventListeners = false,
      shouldScrollMenu = false,
      "data-testid": dataTestId
    }: MenuProps,
    forwardedRef: React.ForwardedRef<HTMLElement>
  ) => {
    const ref = useRef(null);
    const mergedRef = useMergeRef(ref, forwardedRef);

    const overrideId = useMenuId(id);
    const splitMenuItemIconButtonRef = useRef<HTMLElement>(null);

    const [activeItemIndex, setActiveItemIndex] = useState(focusItemIndex);
    const [isInitialSelectedState, setIsInitialSelectedState] = useState(false);

    const children = useMemo(() => {
      const allChildren = React.Children.toArray(originalChildren) as MenuChild[];
      return allChildren.filter(child => {
        if (child.type.isMenuChild) return true;
        console.error(
          "Menu child must be a menuChild item (such as MenuItem, MenuDivider, MenuTitle, etc). This child is not supported: ",
          child
        );
        return false;
      });
    }, [originalChildren]);

    const updateActiveItemIndex = useCallback(
      (index: number) => {
        setActiveItemIndex(index);

        const activeChild = children[index];
        const ariaActiveDescendant = React.isValidElement(activeChild)
          ? activeChild?.props?.id || `${overrideId}-item-${index}`
          : undefined;
        if (ariaActiveDescendant) {
          ref?.current?.setAttribute("aria-activedescendant", ariaActiveDescendant);
        } else {
          ref?.current?.removeAttribute("aria-activedescendant");
        }
      },
      [children, overrideId]
    );

    const onSetActiveItemIndexCallback = useCallback(
      (index: number) => {
        onItemFocus && onItemFocus(index);
        updateActiveItemIndex(index);
        setIsInitialSelectedState(false);
      },
      [updateActiveItemIndex, onItemFocus]
    );

    const { setSubMenuIsOpenByIndex, hasOpenSubMenu, openSubMenuIndex, setOpenSubMenuIndex, resetOpenSubMenuIndex } =
      useSubMenuIndex();

    const onCloseMenu = useOnCloseMenu({
      setActiveItemIndex: onSetActiveItemIndexCallback,
      setOpenSubMenuIndex,
      onClose
    });

    useClickOutside({ ref, callback: () => onCloseMenu(), ignoreClasses: PORTALED_SUB_MENU_SELECTORS });
    useCloseMenuOnKeyEvent({ hasOpenSubMenu, onCloseMenu, ref, onClose, isSubMenu, useDocumentEventListeners });

    const { getNextSelectableIndex, getPreviousSelectableIndex } = useAdjacentSelectableMenuIndex({
      children: children as ReactElement[]
    });
    useMenuKeyboardNavigation({
      hasOpenSubMenu,
      getNextSelectableIndex,
      getPreviousSelectableIndex,
      activeItemIndex,
      setActiveItemIndex: onSetActiveItemIndexCallback,
      isVisible,
      ref,
      useDocumentEventListeners
    });
    useMouseLeave({
      resetOpenSubMenuIndex,
      hasOpenSubMenu,
      ref,
      setActiveItemIndex: onSetActiveItemIndexCallback
    });
    useFocusOnMount({
      focusItemIndexOnMount,
      focusChildOnMount: children[focusItemIndexOnMount] as ReactElement,
      getNextSelectableIndex,
      updateActiveItemIndex,
      setIsInitialFocusSet: setIsInitialSelectedState
    });

    const onMouseMove = useCallback(() => {
      setIsInitialSelectedState(true);
    }, [setIsInitialSelectedState]);

    const previousHasOpenSubMenu = usePrevious(hasOpenSubMenu);
    useEffect(() => {
      if (hasOpenSubMenu || useDocumentEventListeners) return;
      if (activeItemIndex > -1 && previousHasOpenSubMenu) {
        // the submenu was just closed, so we want to focus the menu to capture keyboard events
        ref?.current?.focus();
      }
    }, [activeItemIndex, hasOpenSubMenu, previousHasOpenSubMenu, useDocumentEventListeners]);

    useIsomorphicLayoutEffect(() => {
      if (!focusOnMount || useDocumentEventListeners) return;
      requestAnimationFrame(() => {
        ref && ref.current && ref.current.focus();
      });
    }, [ref, focusOnMount, useDocumentEventListeners]);

    const { focusWithinProps } = useFocusWithin({
      onBlurWithin: event => {
        if ((event.relatedTarget as Element | null)?.closest?.(PORTALED_SUB_MENU_SELECTOR)) return;
        onCloseMenu && onCloseMenu();
      }
    });

    const leadingChild = children[0];
    const leadingTitleId =
      !ariaLabelProp && leadingChild?.type?.isMenuTitle && (leadingChild.props as { caption?: unknown }).caption
        ? generateMenuItemId(overrideId, leadingChild, 0)
        : undefined;
    const ariaLabel = leadingTitleId ? undefined : ariaLabelProp ?? "Menu";

    const sectionTitleIds = useMemo(() => {
      const ids: Record<number, string> = {};
      let pendingTitleId: string | undefined;
      children.forEach((child, index) => {
        if (child.type?.isMenuTitle) {
          const hasCaption = Boolean((child.props as { caption?: unknown }).caption);
          pendingTitleId =
            hasCaption && !(index === 0 && leadingTitleId) ? generateMenuItemId(overrideId, child, index) : undefined;
          return;
        }
        if (child.type?.isSelectable && pendingTitleId) {
          ids[index] = pendingTitleId;
          pendingTitleId = undefined;
        }
      });
      return ids;
    }, [children, overrideId, leadingTitleId]);

    return (
      <ul
        onFocus={focusWithinProps?.onFocus}
        onBlur={focusWithinProps?.onBlur}
        id={overrideId}
        data-testid={dataTestId || getTestId(ComponentDefaultTestId.MENU, id)}
        data-vibe={ComponentVibeId.MENU}
        className={cx(styles.menu, getStyle(styles, size), className)}
        ref={mergedRef}
        tabIndex={tabIndex}
        aria-label={ariaLabel}
        aria-labelledby={leadingTitleId}
        role="menu"
        aria-describedby={ariaDescribedBy}
        onMouseOver={onMouseMove}
      >
        {children &&
          React.Children.map(children, (child, index) => {
            if (!React.isValidElement(child)) return null;
            const menuChild = child as MenuChild;
            const sectionTitleId = sectionTitleIds[index];
            const ownDescribedBy = (child.props as { "aria-describedby"?: string })["aria-describedby"];
            const clonedChild = React.cloneElement(child, {
              ...child?.props,
              ...(sectionTitleId && {
                "aria-describedby": [ownDescribedBy, sectionTitleId].filter(Boolean).join(" ")
              }),
              activeItemIndex,
              index,
              setActiveItemIndex: updateActiveItemIndex,
              menuRef: ref,
              resetOpenSubMenuIndex,
              isParentMenuVisible: isVisible,
              setSubMenuIsOpenByIndex,
              hasOpenSubMenu: index === openSubMenuIndex,
              closeMenu: onCloseMenu,
              id: generateMenuItemId(overrideId, child, index),
              useDocumentEventListeners,
              isInitialSelectedState,
              shouldScrollMenu,
              getNextSelectableIndex,
              getPreviousSelectableIndex,
              isUnderSubMenu: isSubMenu,
              splitMenuItemIconButtonRef
            });
            if (menuChild.type?.isSelectable) return clonedChild;
            return (
              <li role="none" className={styles.nonItem} aria-hidden={menuChild.type?.isMenuTitle ? true : undefined}>
                {clonedChild}
              </li>
            );
          })}
      </ul>
    );
  }
);

Object.assign(Menu, {
  isMenu: true,
  supportFocusOnMount: true
});

export default Menu;
