import { useEffect, useRef } from "react";
import { isClient } from "@vibe/shared";

const ESCAPE_KEY = "Escape";

// Dialogs that currently claim Escape for themselves, in the order they opened.
const openScopedLayers: object[] = [];

function swallowEscapeKeyUp(event: KeyboardEvent) {
  if (event.key === ESCAPE_KEY) {
    event.stopPropagation();
  }
}

/**
 * Lets the most recently opened dialog claim Escape, so dismissing it does not also dismiss the dialog
 * it was opened inside of. Only the last layer to register acts on the key.
 */
export default function useScopedEscape(isEnabled: boolean, onEscape: (event: KeyboardEvent) => void) {
  const onEscapeRef = useRef(onEscape);
  onEscapeRef.current = onEscape;

  useEffect(() => {
    if (!isEnabled || !isClient()) return;

    const layer = {};
    openScopedLayers.push(layer);

    const handleEscapeKeyDown = (event: KeyboardEvent) => {
      if (event.key !== ESCAPE_KEY || openScopedLayers[openScopedLayers.length - 1] !== layer) return;

      // Stopping in the capture phase keeps the key from reaching ancestor dialogs, the document-level
      // listeners they bind, and React's root handlers. The paired keyup needs a guard of its own,
      // because Dialog's dismissal listener is bound to keyup, which this keydown cannot suppress.
      event.stopPropagation();
      document.addEventListener("keyup", swallowEscapeKeyUp, { capture: true, once: true });
      onEscapeRef.current(event);
    };

    document.addEventListener("keydown", handleEscapeKeyDown, true);
    return () => {
      document.removeEventListener("keydown", handleEscapeKeyDown, true);
      const index = openScopedLayers.indexOf(layer);
      if (index !== -1) openScopedLayers.splice(index, 1);
    };
  }, [isEnabled]);
}
