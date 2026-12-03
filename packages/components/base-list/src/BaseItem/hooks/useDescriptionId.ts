import React, { useState } from "react";

let descriptionIdCounter = 0;

const useGeneratedId: () => string =
  "useId" in React
    ? () => (React as unknown as { useId: () => string }).useId()
    : () => {
        const [generatedId] = useState(() => String(++descriptionIdCounter));
        return generatedId;
      };

/**
 * Returns a stable id for an item's accessible-description element. Derived from the item's own id
 * when it has one, otherwise generated (React.useId where available, a counter on React < 18).
 */
export function useDescriptionId(itemId: string | undefined): string {
  const generatedId = useGeneratedId();
  return itemId ? `${itemId}-description` : `base-item-description-${generatedId}`;
}
