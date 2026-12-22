import React, { forwardRef, useEffect, useRef, useState } from "react";
import { BaseItem } from "@vibe/base-list";
import styles from "./DropdownBaseList.module.scss";
import { type DropdownBaseListProps } from "./DropdownBaseList.types";
import { Flex } from "@vibe/layout";
import { Text, type TextType } from "@vibe/typography";
import cx from "classnames";
import { Divider } from "@vibe/divider";

// Lets the empty live region reach the accessibility tree (e.g. after the popup turns visible) before text lands in it.
const NO_OPTIONS_ANNOUNCEMENT_DELAY = 100;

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
      renderOptions = true,
      onScroll,
      maxMenuHeight = 300,
      isNoOptionsMessageAnnounced = false
    }: DropdownBaseListProps<Item>,
    ref: React.Ref<HTMLUListElement>
  ) => {
    const textVariant: TextType = size === "small" ? "text2" : "text1";

    const isEmpty = renderOptions && options.every(group => group.options?.length === 0);
    const noOptionsMessageRef = useRef<HTMLDivElement>(null);
    const [noOptionsAnnouncement, setNoOptionsAnnouncement] = useState("");

    useEffect(() => {
      if (!isNoOptionsMessageAnnounced || !isEmpty) {
        setNoOptionsAnnouncement("");
        return;
      }
      const timer = setTimeout(() => {
        setNoOptionsAnnouncement(
          typeof noOptionsMessage === "string"
            ? noOptionsMessage
            : noOptionsMessageRef.current?.textContent?.trim() ?? ""
        );
      }, NO_OPTIONS_ANNOUNCEMENT_DELAY);
      return () => clearTimeout(timer);
    }, [isNoOptionsMessageAnnounced, isEmpty, noOptionsMessage]);

    const noOptionsMessageA11yProps = isNoOptionsMessageAnnounced
      ? { "aria-hidden": typeof noOptionsMessage === "string" ? true : undefined }
      : { role: "status" };

    const defaultContent = renderOptions ? (
      isEmpty ? (
        <div ref={noOptionsMessageRef} {...noOptionsMessageA11yProps}>
          {typeof noOptionsMessage === "string" ? (
            <Flex justify="center">
              <BaseItem component="div" item={{ label: noOptionsMessage, value: "" }} size={size} readOnly />
            </Flex>
          ) : (
            noOptionsMessage
          )}
        </div>
      ) : (
        options.map((group, groupIndex) => (
          <React.Fragment key={group.label ?? groupIndex}>
            {group.label && (
              <li className={cx(styles.groupTitle, { [styles.sticky]: stickyGroupTitle })}>
                <Text type={textVariant} color="inherit">
                  {group.label}
                </Text>
              </li>
            )}
            {group.options.map((option, itemIndex) => {
              // downshift's useCombobox sets aria-selected to mark a single item (the tracked
              // selectedItem), which is wrong for multi-select. Drop it so BaseItem's aria-selected
              // (derived from the full selectedItems list below) is authoritative.
              const { "aria-selected": _downshiftAriaSelected, ...itemProps } =
                getItemProps?.({ item: option, index: option.index }) ?? {};
              const isHighlighted =
                highlightedIndex !== undefined && highlightedIndex === option.index && !option.disabled;
              const isSelected =
                selectedItems?.some(selectedItem => selectedItem?.value === option.value) && !option.disabled;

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
            })}
            {withGroupDivider && groupIndex < options.length - 1 && <Divider />}
          </React.Fragment>
        ))
      )
    ) : null;

    const list = (
      <ul
        ref={ref}
        dir={dir}
        className={styles.wrapper}
        {...getMenuProps?.({ "aria-label": menuAriaLabel })}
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

    if (!isNoOptionsMessageAnnounced) {
      return list;
    }

    return (
      <>
        {list}
        <div role="status" className={styles.visuallyHidden}>
          {noOptionsAnnouncement}
        </div>
      </>
    );
  }
);

export default DropdownBaseList as <Item extends Record<string, unknown>>(
  props: DropdownBaseListProps<Item> & { ref?: React.Ref<HTMLUListElement> }
) => React.ReactElement;
