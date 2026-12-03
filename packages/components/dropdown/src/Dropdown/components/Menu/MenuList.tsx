import React from "react";
import BaseList from "../DropdownBaseList/DropdownBaseList";
import { useDropdownContext } from "../../context/DropdownContext";
import { type BaseItemData } from "@vibe/base-list";

const MenuList = <Item extends BaseItemData<Record<string, unknown>>>() => {
  const {
    filteredOptions,
    highlightedIndex,
    getMenuProps,
    getItemProps,
    optionRenderer,
    menuRenderer,
    size,
    withGroupDivider,
    stickyGroupTitle,
    dir,
    noOptionsMessage,
    maxMenuHeight,
    onScroll,
    menuAriaLabel,
    selectedItem,
    selectedItems,
    multi,
    isOpen,
    boxMode,
    label,
    "aria-label": ariaLabel,
    inputAriaLabel
  } = useDropdownContext<Item>();

  const currentSelection = selectedItems?.length > 0 ? selectedItems : selectedItem ? [selectedItem] : [];

  // Fall back to the field's own name so the listbox still has one when there's no label, mirroring
  // DropdownInput. Supplying an aria-label also makes downshift drop its aria-labelledby.
  const resolvedMenuAriaLabel = menuAriaLabel || (label ? undefined : ariaLabel || inputAriaLabel);

  const enhancedGetMenuProps = (props?: Record<string, unknown>) => {
    const { "aria-labelledby": labelledBy, ...baseProps } = getMenuProps?.(props) || {};
    return {
      ...baseProps,
      // downshift points aria-labelledby at the field label's id, but DropdownBase only renders that
      // label when `label` is set — otherwise the IDREF dangles and resolves to no name at all.
      ...(label ? { "aria-labelledby": labelledBy } : {}),
      ...(multi ? { "aria-multiselectable": "true" } : {})
    };
  };

  return (
    <BaseList<Item>
      size={size}
      options={filteredOptions}
      selectedItems={currentSelection}
      highlightedIndex={highlightedIndex}
      menuAriaLabel={resolvedMenuAriaLabel}
      getMenuProps={enhancedGetMenuProps}
      getItemProps={getItemProps}
      withGroupDivider={withGroupDivider}
      stickyGroupTitle={stickyGroupTitle}
      dir={dir}
      itemRenderer={optionRenderer}
      noOptionsMessage={noOptionsMessage}
      renderOptions={boxMode ? true : isOpen}
      onScroll={onScroll}
      maxMenuHeight={maxMenuHeight}
      menuRenderer={menuRenderer}
    />
  );
};

export default MenuList;
