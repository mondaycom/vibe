import type React from "react";
import { useCallback } from "react";
import { keyCodes } from "../constants";

export function useKeyboardButtonPressedFunc(onClick: (event: React.KeyboardEvent) => void) {
  return useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === keyCodes.SPACE || e.key === keyCodes.ENTER) {
        // Like a native button, Space must not scroll or type into an element focused by onClick.
        // Bubbled events are left alone so nested inputs and buttons keep their own Space handling.
        if (e.key === keyCodes.SPACE && e.target === e.currentTarget) {
          e.preventDefault();
        }
        onClick(e);
      }
    },
    [onClick]
  );
}
