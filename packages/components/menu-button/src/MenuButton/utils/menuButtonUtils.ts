const TABBABLE_SELECTOR = [
  "a[href]",
  "area[href]",
  "button:not([disabled])",
  "input:not([disabled]):not([type='hidden'])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "iframe",
  "[contenteditable='true']",
  "[tabindex]"
].join(",");

const isTabbable = (element: HTMLElement) => element.tabIndex >= 0 && !element.closest("[hidden], [inert]");

/**
 * Returns the element before or after `reference` in sequential focus order (positive `tabindex` is not supported).
 * Only elements inside `root` are considered (the whole document by default), and elements inside `excludedContainer` are skipped.
 */
export function getAdjacentTabbableElement(
  reference: HTMLElement,
  isBackward: boolean,
  root?: HTMLElement | null,
  excludedContainer?: HTMLElement | null
): HTMLElement | null {
  const tabbables = Array.from((root || document).querySelectorAll<HTMLElement>(TABBABLE_SELECTOR)).filter(
    element => element === reference || (isTabbable(element) && !excludedContainer?.contains(element))
  );
  const referenceIndex = tabbables.indexOf(reference);
  if (referenceIndex === -1) return null;
  return (isBackward ? tabbables[referenceIndex - 1] : tabbables[referenceIndex + 1]) || null;
}
