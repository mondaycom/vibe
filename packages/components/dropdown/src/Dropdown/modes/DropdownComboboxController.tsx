import React, { useState } from "react";
import { type DropdownSingleControllerProps } from "../Dropdown.types";
import useDropdownCombobox from "../hooks/useDropdownCombobox";
import { type BaseItemData } from "@vibe/base-list";
import { type DropdownContextProps } from "../context/DropdownContext.types";
import DropdownWrapperUI from "../components/DropdownWrapperUI";
import useScreenReaderNavigableMenu from "../hooks/useScreenReaderNavigableMenu";

const DropdownComboboxController = <Item extends BaseItemData<Record<string, unknown>>>(
  props: DropdownSingleControllerProps<Item>
) => {
  const {
    options,
    isMenuOpen: isMenuOpenProp,
    autoFocus,
    closeMenuOnSelect = true,
    defaultValue,
    value,
    inputValue: inputValueProp,
    onChange,
    onInputChange,
    onMenuClose,
    onMenuOpen,
    onOptionSelect,
    filterOption,
    showSelectedOptions = true,
    clearable = true,
    searchable = true,
    multi = false,
    dropdownRef,
    onFocus,
    onBlur,
    onKeyDown,
    onClear,
    loading = false,
    size = "medium",
    id,
    readOnly,
    disabled,
    boxMode = false,
    inlineSelectedValue = false,
    isScreenReaderNavigable = false
  } = props;

  const [isFocused, setIsFocused] = useState(false);

  const handleOptionSelect = (item: Item | null) => {
    onOptionSelect?.(item);
    if (item) {
      setIsFocused(false);
    }
  };

  const {
    isOpen,
    inputValue: hookInputValue,
    highlightedIndex,
    getToggleButtonProps,
    getLabelProps,
    getMenuProps,
    getItemProps,
    getInputProps: hookGetInputProps,
    reset: hookReset,
    filteredOptions,
    selectedItem: hookSelectedItem,
    toggleMenu,
    closeMenu
  } = useDropdownCombobox<Item>(
    options,
    boxMode ? undefined : isMenuOpenProp,
    autoFocus,
    closeMenuOnSelect,
    defaultValue,
    value,
    inputValueProp,
    onChange,
    onInputChange,
    onMenuClose,
    onMenuOpen,
    handleOptionSelect,
    filterOption,
    showSelectedOptions,
    id,
    inlineSelectedValue
  );

  const { onInputFocus: onScreenReaderNavigableInputFocus, onInputBlur: onScreenReaderNavigableInputBlur } =
    useScreenReaderNavigableMenu(isScreenReaderNavigable && !boxMode, isOpen, closeMenu);

  const contextValue: DropdownContextProps<Item> = {
    ...props,
    isOpen: boxMode ? true : isOpen,
    inputValue: hookInputValue ?? null,
    highlightedIndex,
    selectedItem: hookSelectedItem,
    selectedItems: [],
    filteredOptions,
    getToggleButtonProps,
    getLabelProps,
    getMenuProps,
    getItemProps,
    getInputProps: (inputOptions?: any) => {
      return hookGetInputProps!({
        ...(inputOptions || {}),
        disabled: readOnly || disabled,
        onFocus: (event: React.FocusEvent<HTMLInputElement>) => {
          onScreenReaderNavigableInputFocus(event);
          setIsFocused(true);
          onFocus?.(event as any);
          inputOptions?.onFocus?.(event);
        },
        onBlur: (event: React.FocusEvent<HTMLInputElement>) => {
          setIsFocused(false);
          onBlur?.(event);
          inputOptions?.onBlur?.(event);
          onScreenReaderNavigableInputBlur(event);
        },
        onKeyDown: (event: React.KeyboardEvent<HTMLInputElement>) => {
          onKeyDown?.(event);
          inputOptions?.onKeyDown?.(event);
        }
      });
    },
    reset: hookReset,
    contextOnClear: () => {
      hookReset();
      onClear?.();
    },
    contextOnOptionRemove: () => {},
    addSelectedItem: undefined,
    removeSelectedItem: undefined,
    isFocused,
    clearable,
    searchable,
    multi,
    closeMenuOnSelect,
    size,
    toggleMenu,
    loading
  };
  return <DropdownWrapperUI contextValue={contextValue} dropdownRef={dropdownRef} />;
};

export default DropdownComboboxController;
