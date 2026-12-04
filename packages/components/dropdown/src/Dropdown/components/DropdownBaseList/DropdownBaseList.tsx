import React, { forwardRef } from "react";
import { BaseItem, type BaseItemData } from "@vibe/base-list";
import styles from "./DropdownBaseList.module.scss";
import { type DropdownBaseListProps } from "./DropdownBaseList.types";
import { Text, type TextType } from "@vibe/typography";
import cx from "classnames";
import { Divider } from "@vibe/divider";
import { getStyle } from "@vibe/shared";

const DropdownBaseList = forwardRef(
  <Item extends Record<string, unknown>>(
    {
      options,
      selectedItems,
      highlightedIndex,
      keyboardHighlight = false,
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
      renderOptions = true,
      onScroll,
      maxMenuHeight = 300
    }: DropdownBaseListProps<Item>,
    ref: React.Ref<HTMLUListElement>
  ) => {
    const textVariant: TextType = size === "small" ? "text2" : "text1";

    const { ref: menuRef, ...menuProps } = (getMenuProps?.({ "aria-label": menuAriaLabel }) ?? {}) as Record<
      string,
      unknown
    > & { ref?: React.Ref<HTMLDivElement> };
    const listId = typeof menuProps.id === "string" ? menuProps.id : undefined;

    const isEmpty = options.every(group => group.options?.length === 0);
    const showNoOptions = renderOptions && isEmpty;

    const noOptionsContent =
      typeof noOptionsMessage === "string" ? (
        <div className={cx(styles.noOptions, getStyle(styles, size))}>
          <Text type={textVariant} color="inherit">
            {noOptionsMessage}
          </Text>
        </div>
      ) : (
        noOptionsMessage
      );

    const renderOption = (option: BaseItemData<Item>, itemIndex: number) => {
      const { "aria-selected": _downshiftAriaSelected, ...itemProps } =
        getItemProps?.({ item: option, index: option.index }) ?? {};
      const isHighlighted = highlightedIndex !== undefined && highlightedIndex === option.index && !option.disabled;
      const isSelected = selectedItems?.some(selectedItem => selectedItem?.value === option.value) && !option.disabled;

      return (
        <BaseItem<Item>
          itemProps={itemProps}
          key={typeof option.value === "string" ? option.value : itemIndex}
          className={cx({ [styles.keyboardHighlighted]: isHighlighted && keyboardHighlight })}
          size={size}
          highlighted={isHighlighted}
          selected={isSelected}
          itemRenderer={itemRenderer}
          item={option}
          role="option"
        />
      );
    };

    const hasMenuRenderer = Boolean(menuRenderer);
    const hasCustomMenu = hasMenuRenderer && renderOptions;

    const renderGroupTitle = (label: string, titleProps?: React.LiHTMLAttributes<HTMLLIElement>) => (
      <li {...titleProps} className={cx(styles.groupTitle, { [styles.sticky]: stickyGroupTitle })}>
        <Text type={textVariant} color="inherit">
          {label}
        </Text>
      </li>
    );

    const optionsContent = options.map((group, groupIndex) => {
      const groupKey = group.label ?? groupIndex;
      const withDivider = withGroupDivider && groupIndex < options.length - 1;
      const groupOptions = group.options.map(renderOption);

      if (hasMenuRenderer) {
        return (
          <React.Fragment key={groupKey}>
            {group.label && renderGroupTitle(group.label)}
            {groupOptions}
            {withDivider && <Divider />}
          </React.Fragment>
        );
      }

      if (!group.label) {
        return (
          <React.Fragment key={groupKey}>
            {groupOptions}
            {withDivider && (
              <li role="presentation" aria-hidden="true" className={styles.dividerItem}>
                <Divider />
              </li>
            )}
          </React.Fragment>
        );
      }

      const groupTitleId = listId ? `${listId}-group-${groupIndex}` : undefined;

      return (
        <li key={groupKey} role="none" className={styles.group}>
          <ul
            role="group"
            aria-labelledby={groupTitleId}
            aria-label={groupTitleId ? undefined : group.label}
            className={styles.groupList}
          >
            {renderGroupTitle(group.label, { role: "presentation", id: groupTitleId })}
            {groupOptions}
          </ul>
          {withDivider && (
            <div aria-hidden="true">
              <Divider />
            </div>
          )}
        </li>
      );
    });

    const defaultContent = !renderOptions ? null : isEmpty ? (
      <div role="status">{noOptionsContent}</div>
    ) : (
      optionsContent
    );
    const customMenu =
      menuRenderer && renderOptions
        ? menuRenderer({
            children: defaultContent,
            filteredOptions: options,
            selectedItem: selectedItems?.[0] || null,
            selectedItems: selectedItems || []
          })
        : undefined;

    return (
      <div ref={menuRef}>
        <ul
          ref={ref}
          dir={dir}
          className={styles.wrapper}
          {...menuProps}
          hidden={showNoOptions && !hasCustomMenu ? true : undefined}
          onScroll={onScroll}
          style={{ maxHeight: maxMenuHeight }}
        >
          {hasCustomMenu ? customMenu : !isEmpty && defaultContent}
        </ul>
        <div role="status" dir={dir}>
          {showNoOptions && !hasCustomMenu && noOptionsContent}
        </div>
      </div>
    );
  }
);

export default DropdownBaseList as <Item extends Record<string, unknown>>(
  props: DropdownBaseListProps<Item> & { ref?: React.Ref<HTMLUListElement> }
) => React.ReactElement;
