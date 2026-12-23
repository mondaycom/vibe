import React, { useMemo, useRef } from "react";
import { createPortal } from "react-dom";
import { DialogContentContainer } from "@vibe/dialog";
import { useFloating, flip, shift, autoUpdate, type Placement } from "@floating-ui/react-dom";
import { type MenuChild } from "../../../Menu/MenuConstants";
import { type MenuItemSubMenuProps } from "./MenuItemSubMenu.types";
import { useIsomorphicLayoutEffect, isClient, PORTALED_SUB_MENU_ATTRIBUTE } from "@vibe/shared";

const DEFAULT_FALLBACK_PLACEMENTS: Placement[] = ["right-end", "left-start", "left-end"];

const MenuItemSubMenu = ({
  id,
  anchorRef,
  open,
  autoFocusOnMount,
  onClose,
  children,
  submenuPosition,
  autoAdjustOnSubMenuContentResize,
  shouldPortalSubMenu = false
}: MenuItemSubMenuProps) => {
  const childRef = useRef<HTMLDivElement>(null);
  const shouldPortal = shouldPortalSubMenu && isClient();

  useIsomorphicLayoutEffect(() => {
    if (!autoFocusOnMount || !open || !childRef?.current) {
      return;
    }
    requestAnimationFrame(() => {
      childRef.current.focus();
    });
  }, [autoFocusOnMount, open]);

  const placement = useMemo<Placement>(
    () => (submenuPosition === "left" ? "left-start" : "right-start"),
    [submenuPosition]
  );

  const {
    refs,
    floatingStyles,
    placement: actualPlacement
  } = useFloating({
    placement,
    strategy: shouldPortal ? "fixed" : "absolute",
    middleware: [flip({ fallbackPlacements: DEFAULT_FALLBACK_PLACEMENTS }), shift()],
    open,
    elements: {
      reference: anchorRef?.current
    },
    // The wrapper stays mounted while the submenu is closed, so only track position while it is open.
    // Otherwise every closed submenu keeps listening to scroll/resize (or runs a rAF loop with
    // autoAdjustOnSubMenuContentResize) and re-measures its anchor for a position nobody sees.
    whileElementsMounted: open
      ? (reference, floating, update) =>
          autoUpdate(reference, floating, update, { animationFrame: !!autoAdjustOnSubMenuContentResize })
      : undefined
  });

  const subMenu: MenuChild = children && React.Children.only(children);
  if (!subMenu?.type?.isMenu) {
    console.error("MenuItem can accept only Menu element as first level child, this element is not valid: ", subMenu);
    return null;
  }

  const floatingSubMenu = (
    <div
      style={{
        ...floatingStyles,
        visibility: open ? "visible" : "hidden",
        ...(shouldPortal && { zIndex: "calc(var(--monday-modal-z-index, 10000) + 1)" })
      }}
      id={shouldPortal ? id : undefined}
      ref={refs.setFloating}
      data-popper-placement={actualPlacement}
      {...(shouldPortal ? { [PORTALED_SUB_MENU_ATTRIBUTE]: "" } : undefined)}
    >
      {subMenu && open && (
        <DialogContentContainer>
          {React.cloneElement(subMenu, {
            ...subMenu?.props,
            isVisible: open,
            isSubMenu: true,
            onClose,
            ref: childRef,
            useDocumentEventListeners: !autoFocusOnMount
          })}
        </DialogContentContainer>
      )}
    </div>
  );

  return shouldPortal ? createPortal(floatingSubMenu, document.body) : floatingSubMenu;
};

export default MenuItemSubMenu;
