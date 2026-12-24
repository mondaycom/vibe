import type React from "react";
import { useCallback } from "react";
import { useKeyEvent, keyCodes, SELECTION_KEYS } from "@vibe/shared";
import { type CloseMenuOption } from "../../Menu/MenuConstants";

const KEYS = [...SELECTION_KEYS, keyCodes.RIGHT_ARROW];
const DOCUMENT_KEYS = [keyCodes.ENTER, keyCodes.RIGHT_ARROW];
const EDITABLE_TAGS = ["INPUT", "TEXTAREA", "SELECT"];
const EDITABLE_ROLES = ["textbox", "searchbox", "combobox"];

const isEditableTarget = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable ||
    EDITABLE_TAGS.includes(target.tagName) ||
    EDITABLE_ROLES.includes(target.getAttribute("role")));

export default function useMenuItemKeyboardEvents({
  onClick,
  disabled,
  isActive,
  index,
  setActiveItemIndex,
  hasChildren,
  shouldShowSubMenu,
  setSubMenuIsOpenByIndex,
  menuRef,
  isMouseEnter,
  closeMenu,
  useDocumentEventListeners,
  splitMenuItem,
  isMouseEnterMenuItem,
  isMouseEnterIconButton
}: {
  onClick: (event: React.MouseEvent | React.KeyboardEvent) => void;
  disabled: boolean;
  isActive: boolean;
  index: number;
  hasChildren: boolean;
  shouldShowSubMenu: boolean;
  setSubMenuIsOpenByIndex: (index: number, isOpen: boolean) => void;
  setActiveItemIndex: (index: number) => void;
  menuRef: React.RefObject<HTMLElement>;
  isMouseEnter: boolean;
  closeMenu: (option: CloseMenuOption) => void;
  useDocumentEventListeners: boolean;
  splitMenuItem?: boolean;
  isMouseEnterMenuItem?: boolean;
  isMouseEnterIconButton?: boolean;
}) {
  const onClickCallback = useCallback(
    (event: React.MouseEvent | React.KeyboardEvent) => {
      const isKeyEvent = event instanceof KeyboardEvent;
      const isSpaceKey = isKeyEvent && (event as React.KeyboardEvent).key === keyCodes.SPACE;

      if (isSpaceKey && isEditableTarget(event.target)) return;
      if (isSpaceKey && event.target === menuRef?.current) event.preventDefault();

      if (!isActive && !isMouseEnter) return;
      if (!setActiveItemIndex || !setSubMenuIsOpenByIndex) {
        console.error("MenuItem must be a first level child of a menu");
        return;
      }

      if (isSpaceKey) event.preventDefault();

      if (isActive && hasChildren) {
        setActiveItemIndex(index);
        if (!splitMenuItem || isMouseEnterIconButton) {
          setSubMenuIsOpenByIndex(index, true);
          return;
        }
      }

      if (isKeyEvent && splitMenuItem) {
        setSubMenuIsOpenByIndex(index, true);
      }

      if (shouldShowSubMenu) return;

      const clickCallback = () => {
        event.preventDefault();
        onClick(event);
        closeMenu({ propagate: true });
      };

      if (isKeyEvent && onClick && !disabled && isActive) {
        if ((event as React.KeyboardEvent).key === "ArrowRight") {
          return;
        }
        clickCallback();
      }

      if (!isKeyEvent && onClick && !disabled && isMouseEnter) {
        if (!isActive) {
          setActiveItemIndex(index);
          if (hasChildren) {
            setSubMenuIsOpenByIndex(index, true);
          }
        }

        if ((splitMenuItem && isMouseEnterMenuItem && !isMouseEnterIconButton) || !hasChildren) {
          // wait for background of menu item to change before trigger click
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              clickCallback();
            });
          });
        }
      }
    },
    [
      isActive,
      isMouseEnter,
      setActiveItemIndex,
      setSubMenuIsOpenByIndex,
      hasChildren,
      splitMenuItem,
      shouldShowSubMenu,
      onClick,
      disabled,
      index,
      closeMenu,
      menuRef,
      isMouseEnterMenuItem,
      isMouseEnterIconButton
    ]
  );

  const onKeyboardClick = useCallback((event: React.KeyboardEvent) => onClickCallback(event), [onClickCallback]);

  useKeyEvent({
    keys: useDocumentEventListeners ? DOCUMENT_KEYS : KEYS,
    callback: onKeyboardClick,
    ref: useDocumentEventListeners ? undefined : menuRef
  });

  return { onClickCallback };
}
