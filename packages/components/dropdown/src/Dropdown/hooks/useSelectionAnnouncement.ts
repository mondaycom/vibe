import { useCallback, useState } from "react";
import { type BaseItemData } from "@vibe/base-list";

/**
 * Builds the live-region message announced when an option is added to a multi-select (WCAG 4.1.3).
 * Returns an empty message while disabled, so no live region is rendered for consumers who have not
 * opted in.
 */
function useSelectionAnnouncement<Item extends BaseItemData<Record<string, unknown>>>(enabled?: boolean) {
  // `nonce` flips a trailing non-breaking space on repeated identical messages. Selecting the same
  // label twice (select, deselect, select again) would otherwise leave the live region's text
  // unchanged, and screen readers only announce on change. NBSP is padding, not announced content.
  const [announcement, setAnnouncement] = useState<{ text: string; nonce: number }>({ text: "", nonce: 0 });

  const announceSelection = useCallback(
    (option: Item) => {
      if (!enabled) return;
      const label = option?.label || String(option?.value ?? "");
      if (!label) return;
      setAnnouncement(prev => ({ text: `${label} selected`, nonce: prev.nonce + 1 }));
    },
    [enabled]
  );

  const message = announcement.text ? `${announcement.text}${announcement.nonce % 2 ? "\u00a0" : ""}` : "";

  return { announceSelection, selectionAnnouncement: message };
}

export default useSelectionAnnouncement;
