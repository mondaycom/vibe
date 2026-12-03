import { useMemo, useCallback, useRef } from "react";
import useDropdownFiltering from "./useDropdownFiltering";
import { useMultipleSelection, useCombobox } from "downshift";
import { type DropdownGroupOption } from "../Dropdown.types";
import { type BaseItemData } from "@vibe/base-list";

function useDropdownMultiCombobox<T extends BaseItemData<Record<string, unknown>>>(
  options: DropdownGroupOption<T>,
  selectedItems: T[],
  setSelectedItems: (items: T[]) => void,
  isMenuOpen: boolean,
  autoFocus?: boolean,
  defaultValue?: T[],
  value?: T[],
  inputValueProp?: string,
  onChange?: (options: T[]) => void,
  onInputChange?: (value: string | null) => void,
  onMenuOpen?: () => void,
  onMenuClose?: () => void,
  onOptionSelect?: (option: T) => void,
  filterOption?: (option: T, inputValue: string) => boolean,
  showSelectedOptions?: boolean,
  id?: string,
  onOptionRemove?: (option: T) => void
) {
  // Use controlled value if provided, otherwise use internal state
  const currentSelectedItems = value !== undefined ? value : selectedItems;

  const { filteredOptions, filterOptions } = useDropdownFiltering<T>(
    options,
    filterOption,
    showSelectedOptions,
    currentSelectedItems
  );
  const flatOptions = useMemo(() => filteredOptions.flatMap(group => group.options), [filteredOptions]);
  // The option downshift would still hold as its own selectedItem if we left it uncontrolled. Used to keep
  // blur-driven selection a no-op when it lands on the option that was just toggled (see InputBlur below).
  const lastSelectedItemRef = useRef<T | null>(null);
  const { getSelectedItemProps, getDropdownProps, addSelectedItem, removeSelectedItem } = useMultipleSelection<T>({
    selectedItems: currentSelectedItems,
    initialSelectedItems: defaultValue,
    stateReducer: (state, { type, changes }) => {
      // Block keyboard-driven removal (Backspace/Delete) of non-removable items.
      if (
        type === useMultipleSelection.stateChangeTypes.SelectedItemKeyDownBackspace ||
        type === useMultipleSelection.stateChangeTypes.SelectedItemKeyDownDelete
      ) {
        const removedItem = state.selectedItems.find(
          item => !(changes.selectedItems || []).some(si => si.value === item.value)
        );
        if (removedItem?.removable === false) {
          return { ...changes, selectedItems: state.selectedItems };
        }
      }
      return changes;
    },
    onSelectedItemsChange: ({ selectedItems }) => {
      if (value === undefined) {
        setSelectedItems(selectedItems || []);
      }
      onChange?.(selectedItems || []);
    },
    onStateChange: ({ type, selectedItems: newSelectedItems }) => {
      // Notify onOptionRemove for keyboard-driven chip deletion (× button uses contextOnOptionRemove).
      if (
        (type === useMultipleSelection.stateChangeTypes.SelectedItemKeyDownBackspace ||
          type === useMultipleSelection.stateChangeTypes.SelectedItemKeyDownDelete) &&
        newSelectedItems
      ) {
        const removedItem = currentSelectedItems.find(item => !newSelectedItems.some(si => si.value === item.value));
        if (removedItem) onOptionRemove?.(removedItem);
      }
    }
  });

  const {
    isOpen,
    inputValue,
    highlightedIndex,
    getToggleButtonProps,
    getLabelProps,
    getMenuProps,
    getInputProps,
    getItemProps,
    reset: downshiftReset,
    openMenu,
    toggleMenu,
    closeMenu,
    selectItem
  } = useCombobox<T>({
    items: flatOptions,
    itemToString: item => item?.label ?? "",
    itemToKey: item => (item?.value !== undefined ? String(item.value) : ""),
    isItemDisabled: item => Boolean(item.disabled),
    // Selection lives in useMultipleSelection. Keeping downshift's selectedItem empty makes every Enter, Space
    // or click a change, so re-toggling the option that was just toggled fires onSelectedItemChange.
    selectedItem: null,
    isOpen: isMenuOpen,
    initialIsOpen: autoFocus,
    initialInputValue: inputValueProp ?? "",
    id,
    onIsOpenChange: ({ isOpen }) => {
      // Reset the text filter on any open/close change so the full list is always ready.
      filterOptions("");
      isOpen ? onMenuClose?.() : onMenuOpen?.();
    },
    onInputValueChange: useCallback(
      ({ inputValue, type }) => {
        // Only filter on actual user typing. Downshift also writes values into the input on
        // open/close/selection — those changes must not filter the list.
        if (type === useCombobox.stateChangeTypes.InputChange) {
          filterOptions(inputValue || "");
        }
        onInputChange?.(inputValue);
      },
      [onInputChange, filterOptions]
    ),
    onSelectedItemChange: ({ selectedItem: newSelectedItem }) => {
      if (!newSelectedItem) return;
      const existingItem = currentSelectedItems.find(item => item.value === newSelectedItem.value);
      if (existingItem) {
        // Re-selecting a non-removable item must not toggle it off.
        if (existingItem.removable === false) return;
        removeSelectedItem(existingItem);
        onOptionRemove?.(existingItem);
      } else {
        addSelectedItem(newSelectedItem);
      }
      onOptionSelect?.(newSelectedItem);
      filterOptions("");
    },
    stateReducer: (state, actionAndChanges) => {
      const { type, changes } = actionAndChanges;

      switch (type) {
        // FunctionSelectItem (Space toggling the highlighted option, see getInputProps below) is
        // handled the same as Enter/click selection.
        case useCombobox.stateChangeTypes.InputKeyDownEnter:
        case useCombobox.stateChangeTypes.ItemClick:
        case useCombobox.stateChangeTypes.FunctionSelectItem:
          lastSelectedItemRef.current = changes.selectedItem ?? null;
          // Keep the menu open and clear the input to restore the placeholder.
          return {
            ...changes,
            inputValue: null,
            isOpen: true,
            highlightedIndex: (changes.selectedItem?.index as number) ?? 0
          };
        case useCombobox.stateChangeTypes.InputBlur:
          // Blur selects the highlighted option, which stays pinned on the option just toggled. While
          // selectedItem was uncontrolled that was a no-op (no change), so keep it one.
          if (changes.selectedItem && changes.selectedItem === lastSelectedItemRef.current) {
            return { ...changes, selectedItem: null, inputValue: null };
          }
          if (changes.selectedItem) lastSelectedItemRef.current = changes.selectedItem;
          return { ...changes, inputValue: null };
        case useCombobox.stateChangeTypes.ControlledPropUpdatedSelectedItem:
          return { ...changes, inputValue: null };
        case useCombobox.stateChangeTypes.InputKeyDownEscape:
          if (!state.isOpen) lastSelectedItemRef.current = null;
          return changes;
        case useCombobox.stateChangeTypes.FunctionReset:
          lastSelectedItemRef.current = null;
          return changes;
        default:
          if (!changes.isOpen && state.isOpen) {
            return { ...changes, inputValue: null };
          }
          return changes;
      }
    }
  });

  const reset = useCallback(
    (keepItems: T[] = []) => {
      if (value === undefined) {
        setSelectedItems(keepItems);
      }
      downshiftReset();
      onChange?.(keepItems);
    },
    [value, setSelectedItems, downshiftReset, onChange]
  );

  return {
    isOpen,
    inputValue,
    highlightedIndex,
    selectedItems: currentSelectedItems,
    getSelectedItemProps,
    getDropdownProps,
    addSelectedItem,
    getToggleButtonProps,
    getLabelProps,
    getMenuProps,
    getInputProps: (options?: Parameters<typeof getInputProps>[0]) =>
      getInputProps({
        ...options,
        onKeyDown: event => {
          options?.onKeyDown?.(event);
          // Space toggles the highlighted option instead of typing a literal space. It only applies
          // when the user has arrowed to an option (highlightedIndex set, i.e. aria-activedescendant
          // is set); while typing/filtering there is no highlight, so Space types normally.
          if (event.key === " " && !event.defaultPrevented && isOpen && highlightedIndex >= 0) {
            const item = flatOptions[highlightedIndex];
            if (item && !item.disabled) {
              event.preventDefault();
              selectItem(item);
            }
          }
        }
      }),
    getItemProps,
    reset,
    removeSelectedItem,
    filteredOptions,
    openMenu,
    toggleMenu,
    closeMenu
  };
}

export default useDropdownMultiCombobox;
