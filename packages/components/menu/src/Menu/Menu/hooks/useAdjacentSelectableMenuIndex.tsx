import { type ReactElement, useCallback } from "react";
import { isMenuChildSelectable } from "../utils/utils";

export const useAdjacentSelectableMenuIndex = ({
  children,
  shouldFocusDisabledItems = false
}: {
  children: ReactElement[];
  shouldFocusDisabledItems?: boolean;
}) => {
  const getNextSelectableIndex = useCallback(
    (currentActiveItemIndex: number) => {
      let newIndex;
      for (let offset = 1; offset <= children.length; offset++) {
        newIndex = (currentActiveItemIndex + offset) % children.length;
        if (isMenuChildSelectable(children[newIndex], shouldFocusDisabledItems)) {
          return newIndex;
        }
      }
      return null;
    },
    [children, shouldFocusDisabledItems]
  );

  const getPreviousSelectableIndex = useCallback(
    (currentActiveItemIndex: number) => {
      let newIndex;
      for (let offset = children.length - 1; offset > 0; offset--) {
        newIndex = (currentActiveItemIndex + offset) % children.length;
        if (isMenuChildSelectable(children[newIndex], shouldFocusDisabledItems)) {
          return newIndex;
        }
      }
      return null;
    },
    [children, shouldFocusDisabledItems]
  );

  return { getNextSelectableIndex, getPreviousSelectableIndex };
};
