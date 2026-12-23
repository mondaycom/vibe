import React, { forwardRef, useCallback, useMemo, useRef, useState } from "react";
import cx from "classnames";
import { Icon } from "@vibe/icon";
import {
  useMergeRef,
  ComponentDefaultTestId,
  getTestId,
  type ElementContent,
  ComponentVibeId,
  type ElementAllowedColor,
  getElementColor,
  getCSSVar,
  type VibeComponentProps
} from "@vibe/shared";
import { useSetFocus } from "@vibe/hooks";
import { CloseSmall } from "@vibe/icons";
import { Avatar, type AvatarType } from "@vibe/avatar";
import { IconButton } from "@vibe/icon-button";
import { Text } from "@vibe/typography";
import { type SubIcon } from "@vibe/icon";
import { useClickableProps } from "@vibe/clickable";
import styles from "./Chips.module.scss";
import { type ChipsClickableTarget, type ChipsSize } from "./Chips.types";

const CHIPS_AVATAR_SIZE = 18;

export interface ChipsProps extends VibeComponentProps {
  /**
   * The text or content displayed inside the chip.
   */
  label?: ElementContent;
  /**
   * If true, the chip is disabled.
   */
  disabled?: boolean;
  /**
   * If true, the chip is read-only and cannot be deleted.
   */
  readOnly?: boolean;
  /**
   * A React element displayed on the right side.
   */
  rightRenderer?: ElementContent;
  /**
   * A React element displayed on the left side.
   */
  leftRenderer?: ElementContent;
  /**
   * Icon displayed on the right side.
   */
  rightIcon?: SubIcon;
  /**
   * Icon displayed on the left side.
   */
  leftIcon?: SubIcon;
  /**
   * Image URL or text for an avatar displayed on the right.
   */
  rightAvatar?: string;
  /**
   * The type of avatar displayed on the right.
   */
  rightAvatarType?: AvatarType;
  /**
   * Image URL or text for an avatar displayed on the left.
   */
  leftAvatar?: string;
  /**
   * The type of avatar displayed on the left.
   */
  leftAvatarType?: AvatarType;
  /**
   * Class name applied to left or right icons.
   */
  iconClassName?: string;
  /**
   * Class name applied to left or right avatars.
   */
  avatarClassName?: string;
  /**
   * The background color of the chip.
   */
  color?: Exclude<ElementAllowedColor, "dark_indigo" | "blackish">;
  /**
   * The size of the icons inside the chip.
   */
  iconSize?: number | string;
  /**
   * Callback fired when the chip is deleted.
   */
  onDelete?: (id: string, event: React.MouseEvent<HTMLSpanElement>) => void;
  /**
   * If true, disables the chip's entry animation.
   */
  noAnimation?: boolean;
  /**
   * If true, allows the user to select text inside the chip.
   */
  allowTextSelection?: boolean;
  /**
   * Callback fired when the mouse button is pressed on the chip.
   */
  onMouseDown?: (event: React.MouseEvent<HTMLDivElement, MouseEvent>) => void;
  /**
   * Callback fired when the chip is clicked.
   */
  onClick?: (event: React.MouseEvent<HTMLDivElement, MouseEvent>) => void;
  /**
   * The label of the chip for accessibility.
   */
  "aria-label"?: string;
  /**
   * If true, indicates that the chip has a popup.
   */
  "aria-haspopup"?: boolean;
  /**
   * If true, displays a border around the chip.
   */
  showBorder?: boolean;
  /**
   * The label for the close button.
   */
  closeButtonAriaLabel?: string;
  /**
   * If true, removes the default margin from the chip.
   */
  noMargin?: boolean;
  /**
   * The size of the chip.
   */
  size?: ChipsSize;
  /**
   * Which element carries the button semantics when `onClick` or `onMouseDown` is provided.
   * `"wrapper"` (default) puts them on the chip's root element, so a chip that is both clickable and removable
   * renders the remove button nested inside another control, and the chip's accessible name absorbs the remove
   * button's label.
   * `"content"` renders the chip's content inside a real `<button>` that is a sibling of the remove button, so each
   * control is announced and operated separately (WCAG 4.1.2 Name, Role, Value).
   */
  clickableTarget?: ChipsClickableTarget;
}

const Chips = forwardRef(
  (
    {
      className,
      avatarClassName,
      iconClassName,
      id,
      label = "",
      leftIcon = null,
      rightIcon = null,
      leftAvatar = null,
      rightAvatar = null,
      disabled = false,
      readOnly = false,
      allowTextSelection = false,
      color = "primary",
      iconSize = 18,
      onDelete = (_id: string, _e: React.MouseEvent<HTMLSpanElement>) => {},
      onMouseDown,
      onClick,
      noAnimation = true,
      "aria-label": ariaLabel,
      "aria-haspopup": ariaHasPopup = false,
      "data-testid": dataTestId,
      leftAvatarType = "img",
      rightAvatarType = "img",
      showBorder = false,
      leftRenderer,
      rightRenderer,
      closeButtonAriaLabel = "Remove",
      noMargin = false,
      size = "medium",
      clickableTarget = "wrapper"
    }: ChipsProps,
    ref: React.ForwardedRef<HTMLDivElement>
  ) => {
    const componentDataTestId = dataTestId || getTestId(ComponentDefaultTestId.CHIP, id);
    const isClickable = !!onClick || !!onMouseDown;
    const hasClickableWrapper = isClickable && clickableTarget === "wrapper";
    const hasClickableContent = isClickable && clickableTarget === "content";
    const hasCloseButton = !readOnly && !disabled;
    const overrideAriaLabel = ariaLabel || (typeof label === "string" && label) || "";

    const iconButtonRef = useRef(null);
    const componentRef = useRef(null);
    const clickableContentRef = useRef<HTMLButtonElement>(null);

    const [isHovered, setIsHovered] = useState(false);
    const handleMouseEnter = useCallback(() => setIsHovered(true), []);
    const handleMouseLeave = useCallback(() => setIsHovered(false), []);
    const { isFocused } = useSetFocus({ ref: hasClickableContent ? clickableContentRef : componentRef });

    const mergedRef = useMergeRef<HTMLDivElement>(ref, componentRef);

    const overrideClassName = cx(styles.chips, className, {
      [styles.disabled]: disabled,
      [styles.noAnimation]: noAnimation,
      [styles.withUserSelect]: allowTextSelection,
      [styles.border]: showBorder,
      [styles.noMargin]: noMargin,
      [styles.small]: size === "small"
    });
    const clickableClassName = cx(styles.clickable, overrideClassName, {
      [styles.disabled]: disabled,
      [styles.disableTextSelection]: !allowTextSelection
    });
    const clickableContentClassName = cx(styles.clickableContent, {
      [styles.disabled]: disabled
    });

    const backgroundColorStyle = useMemo(() => {
      let cssVar;
      if (disabled) {
        cssVar = getCSSVar("disabled-background-color");
      } else if (isClickable && (isHovered || isFocused)) {
        cssVar = getElementColor(color, true, true);
      } else {
        cssVar = getElementColor(color, true);
      }
      return { backgroundColor: cssVar };
    }, [disabled, isClickable, isHovered, isFocused, color]);

    const onDeleteCallback = useCallback(
      (e: React.MouseEvent<HTMLSpanElement, MouseEvent>) => {
        e.stopPropagation();
        if (onDelete) {
          onDelete(id, e);
        }
      },
      [id, onDelete]
    );

    const onClickCallback = useCallback(
      (e: React.MouseEvent<HTMLElement, MouseEvent>) => {
        if (onClick !== undefined && (e.target as HTMLElement) !== iconButtonRef.current) {
          e.preventDefault();
          onClick(e as React.MouseEvent<HTMLDivElement, MouseEvent>);
        }
      },
      [onClick]
    );

    const clickableProps = useClickableProps(
      {
        onClick: onClickCallback,
        onMouseDown,
        disabled,
        id,
        "data-testid": componentDataTestId,
        "aria-label": overrideAriaLabel,
        "aria-hidden": false,
        "aria-haspopup": ariaHasPopup,
        "aria-expanded": false
      },
      mergedRef
    );
    const wrapperProps = hasClickableWrapper
      ? {
          ...clickableProps,
          ref: mergedRef,
          className: clickableClassName,
          style: backgroundColorStyle,
          onMouseEnter: handleMouseEnter,
          onMouseLeave: handleMouseLeave
        }
      : {
          className: overrideClassName,
          style: backgroundColorStyle,
          ref: mergedRef,
          id: id,
          "data-testid": componentDataTestId,
          onMouseEnter: handleMouseEnter,
          onMouseLeave: handleMouseLeave,
          ...(hasClickableContent ? {} : { "aria-label": overrideAriaLabel, onClick: onClickCallback, onMouseDown })
        };

    const leftAvatarProps = leftAvatarType === "text" ? { text: leftAvatar } : { src: leftAvatar };
    const rightAvatarProps = leftAvatarType === "text" ? { text: rightAvatar } : { src: rightAvatar };

    const content = (
      <>
        {leftAvatar ? (
          <Avatar
            withoutBorder
            className={cx(styles.avatar, styles.left, avatarClassName)}
            customSize={CHIPS_AVATAR_SIZE}
            type={leftAvatarType}
            key={id}
            {...leftAvatarProps}
          />
        ) : null}
        {leftIcon ? (
          <Icon
            className={cx(styles.icon, styles.left, iconClassName)}
            type="font"
            icon={leftIcon}
            size={iconSize}
            ignoreFocusStyle
          />
        ) : null}
        {leftRenderer && <div className={cx(styles.customRenderer, styles.left)}>{leftRenderer}</div>}
        <Text type="text2" className={styles.label}>
          {label}
        </Text>
        {rightIcon ? (
          <Icon
            className={cx(styles.icon, styles.right, iconClassName)}
            type="font"
            icon={rightIcon}
            size={iconSize}
            ignoreFocusStyle
          />
        ) : null}
        {rightAvatar ? (
          <Avatar
            withoutBorder
            className={cx(styles.avatar, styles.right, avatarClassName)}
            customSize={CHIPS_AVATAR_SIZE}
            type={rightAvatarType}
            key={id}
            {...rightAvatarProps}
          />
        ) : null}
        {rightRenderer && <div className={cx(styles.customRenderer, styles.right)}>{rightRenderer}</div>}
      </>
    );

    return (
      <div {...wrapperProps} data-vibe={ComponentVibeId.CHIPS}>
        {hasClickableContent ? (
          <button
            type="button"
            ref={clickableContentRef}
            className={clickableContentClassName}
            disabled={disabled}
            onClick={onClickCallback}
            onMouseDown={onMouseDown as React.MouseEventHandler<HTMLElement>}
            aria-label={overrideAriaLabel || undefined}
            aria-haspopup={ariaHasPopup}
            data-testid={`${componentDataTestId}-clickable-content`}
          >
            {content}
          </button>
        ) : (
          content
        )}
        {hasCloseButton && (
          <IconButton
            size="xxs"
            color="on-primary-color"
            className={cx(styles.icon, styles.close)}
            aria-label={closeButtonAriaLabel}
            hideTooltip
            icon={CloseSmall}
            onClick={onDeleteCallback}
            data-testid={`${componentDataTestId}-close`}
            ref={iconButtonRef}
          />
        )}
      </div>
    );
  }
);

export default Chips;
