import { useEffect } from "react";
import { type ReactElement } from "react";
import { isMenuChildSelectable } from "../utils/utils";

export interface UseFocusOnMountProps {
  focusItemIndexOnMount: number;
  focusChildOnMount: ReactElement;
  getNextSelectableIndex: (index: number) => number | null;
  updateActiveItemIndex: (index: number) => void;
  setIsInitialFocusSet: (state: boolean) => void;
  shouldFocusDisabledItems?: boolean;
}

export const useFocusOnMount = ({
  focusItemIndexOnMount,
  focusChildOnMount,
  getNextSelectableIndex,
  updateActiveItemIndex,
  setIsInitialFocusSet,
  shouldFocusDisabledItems = false
}: UseFocusOnMountProps) => {
  useEffect(() => {
    if (focusItemIndexOnMount === -1) {
      return;
    }

    const indexToFocusOnMount = isMenuChildSelectable(focusChildOnMount, shouldFocusDisabledItems)
      ? focusItemIndexOnMount
      : getNextSelectableIndex(focusItemIndexOnMount);

    if (indexToFocusOnMount !== null) {
      requestAnimationFrame(() => {
        updateActiveItemIndex(indexToFocusOnMount);
        setIsInitialFocusSet(true);
      });
    }
  }, [
    focusChildOnMount,
    focusItemIndexOnMount,
    getNextSelectableIndex,
    setIsInitialFocusSet,
    shouldFocusDisabledItems,
    updateActiveItemIndex
  ]);
};
