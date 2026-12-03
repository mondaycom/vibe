import { useCallback, useEffect, useRef } from "react";
import { ComponentVibeId } from "@vibe/shared";

const DROPDOWN_ROOT_SELECTOR = `[data-vibe="${ComponentVibeId.DROPDOWN}"]`;

/**
 * Keeps a searchable dropdown's menu open while assistive-technology focus moves from the input into the
 * menu (or nowhere, as mobile screen-reader swipes do), and closes it once focus lands outside the dropdown.
 */
function useScreenReaderNavigableMenu(enabled: boolean, isOpen: boolean, closeMenu: () => void) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  const isInsideDropdown = useCallback((target: EventTarget | null) => {
    const input = inputRef.current;
    if (!input || !(target instanceof Node)) return false;
    const root = input.closest(DROPDOWN_ROOT_SELECTOR);
    const menuId = input.getAttribute("aria-controls");
    const menu = menuId ? input.ownerDocument.getElementById(menuId) : null;
    return Boolean(root?.contains(target) || menu?.contains(target));
  }, []);

  const onInputFocus = useCallback((event: React.FocusEvent<HTMLInputElement>) => {
    inputRef.current = event.currentTarget;
  }, []);

  const onInputBlur = useCallback(
    (event: React.FocusEvent<HTMLInputElement>) => {
      if (!enabled) return;
      inputRef.current = event.currentTarget;
      const { relatedTarget } = event;
      if (relatedTarget === null || isInsideDropdown(relatedTarget)) {
        // Skips downshift's InputBlur (which closes the menu); outside clicks/taps still close it.
        (event.nativeEvent as Event & { preventDownshiftDefault?: boolean }).preventDownshiftDefault = true;
      }
    },
    [enabled, isInsideDropdown]
  );

  useEffect(() => {
    if (!enabled || !isOpen) return;
    const doc = inputRef.current?.ownerDocument ?? document;
    const onFocusIn = (event: FocusEvent) => {
      if (inputRef.current && !isInsideDropdown(event.target)) closeMenu();
    };
    doc.addEventListener("focusin", onFocusIn);
    return () => doc.removeEventListener("focusin", onFocusIn);
  }, [enabled, isOpen, closeMenu, isInsideDropdown]);

  return { onInputFocus, onInputBlur };
}

export default useScreenReaderNavigableMenu;
