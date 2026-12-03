import React, { forwardRef } from "react";
import { BaseItem, type BaseItemData } from "@vibe/base-list";
import styles from "./DropdownBaseList.module.scss";
import { type DropdownBaseListProps } from "./DropdownBaseList.types";
import { Flex } from "@vibe/layout";
import { Text, type TextType } from "@vibe/typography";
import cx from "classnames";
import { Divider } from "@vibe/divider";

const DropdownBaseList = forwardRef(
  <Item extends Record<string, unknown>>(
    {
      options,
      selectedItems,
      highlightedIndex,
      menuAriaLabel,
      getMenuProps,
      getItemProps,
      size = "medium",
      withGroupDivider = false,
      dir = "ltr",
      itemRenderer,
      menuRenderer,
      noOptionsMessage = "No results",
      stickyGroupTitle = false,
      hasAccessibleGroups = false,
      renderOptions = true,
      onScroll,
      maxMenuHeight = 300
    }: DropdownBaseListProps<Item>,
    ref: React.Ref<HTMLUListElement>
  ) => {
    const textVariant: TextType = size === "small" ? "text2" : "text1";
    const menuProps = getMenuProps?.({ "aria-label": menuAriaLabel });
    const menuId = typeof menuProps?.id === "string" ? menuProps.id : undefined;

    const renderOption = (option: BaseItemData<Item>, itemIndex: number) => {
      // downshift's useCombobox sets aria-selected to mark a single item (the tracked
      // selectedItem), which is wrong for multi-select. Drop it so BaseItem's aria-selected
      // (derived from the full selectedItems list below) is authoritative.
      const { "aria-selected": _downshiftAriaSelected, ...itemProps } =
        getItemProps?.({ item: option, index: option.index }) ?? {};
      const isHighlighted = highlightedIndex !== undefined && highlightedIndex === option.index && !option.disabled;
      const isSelected = selectedItems?.some(selectedItem => selectedItem?.value === option.value) && !option.disabled;

      return (
        <BaseItem<Item>
          itemProps={itemProps}
          key={typeof option.value === "string" ? option.value : itemIndex}
          size={size}
          highlighted={isHighlighted}
          selected={isSelected}
          itemRenderer={itemRenderer}
          item={option}
          role="option"
        />
      );
    };

    const defaultContent = renderOptions ? (
      options.every(group => group.options?.length === 0) ? (
        <div role="status">
          {typeof noOptionsMessage === "string" ? (
            <Flex justify="center">
              <BaseItem component="div" item={{ label: noOptionsMessage, value: "" }} size={size} readOnly />
            </Flex>
          ) : (
            noOptionsMessage
          )}
        </div>
      ) : (
        options.map((group, groupIndex) => {
          const titleClassName = cx(styles.groupTitle, { [styles.sticky]: stickyGroupTitle });
          const divider = withGroupDivider && groupIndex < options.length - 1 && <Divider />;

          if (hasAccessibleGroups && group.label) {
            const titleId = menuId ? `${menuId}-group-${groupIndex}-title` : undefined;
            return (
              <li key={group.label} role="none" className={styles.groupWrapper}>
                <ul
                  role="group"
                  className={styles.group}
                  aria-labelledby={titleId}
                  aria-label={titleId ? undefined : group.label}
                >
                  <li role="presentation" id={titleId} className={titleClassName}>
                    <Text type={textVariant} color="inherit">
                      {group.label}
                    </Text>
                  </li>
                  {group.options.map(renderOption)}
                </ul>
                {divider}
              </li>
            );
          }

          return (
            <React.Fragment key={group.label ?? groupIndex}>
              {group.label && (
                <li className={titleClassName}>
                  <Text type={textVariant} color="inherit">
                    {group.label}
                  </Text>
                </li>
              )}
              {group.options.map(renderOption)}
              {divider}
            </React.Fragment>
          );
        })
      )
    ) : null;

    return (
      <ul
        ref={ref}
        dir={dir}
        className={styles.wrapper}
        {...menuProps}
        onScroll={onScroll}
        style={{ maxHeight: maxMenuHeight }}
      >
        {menuRenderer && renderOptions
          ? menuRenderer({
              children: defaultContent,
              filteredOptions: options,
              selectedItem: selectedItems?.[0] || null,
              selectedItems: selectedItems || []
            })
          : defaultContent}
      </ul>
    );
  }
);

export default DropdownBaseList as <Item extends Record<string, unknown>>(
  props: DropdownBaseListProps<Item> & { ref?: React.Ref<HTMLUListElement> }
) => React.ReactElement;
