import { camelCase, isNil } from "es-toolkit";
import {
  getStyle,
  getElementColor,
  ComponentDefaultTestId,
  getTestId,
  ComponentVibeId,
  type ElementAllowedColor,
  type VibeComponentProps
} from "@vibe/shared";
import cx from "classnames";
import React, { type AriaRole, useCallback, useMemo } from "react";
import { type AvatarAriaTarget, type AvatarSize, type AvatarType } from "./Avatar.types";
import AvatarBadge, { type AvatarBadgeProps } from "./AvatarBadge";
import AvatarContent from "./AvatarContent";
import { Tooltip, type TooltipProps } from "@vibe/tooltip";
import { ClickableWrapper } from "@vibe/clickable";
import { type SubIcon } from "@vibe/icon";
import styles from "./Avatar.module.scss";

export interface AvatarProps extends VibeComponentProps {
  /**
   * The image source for the avatar.
   */
  src?: string;
  /**
   * The text displayed inside the avatar.
   */
  text?: string;
  /**
   * Props passed to the Tooltip component. See full options in the [Tooltip documentation](https://vibe.monday.com/?path=/docs/components-tooltip--docs).
   */
  tooltipProps?: Partial<TooltipProps>;
  /**
   * The ARIA label of the avatar.
   */
  "aria-label"?: string;
  /**
   * If true, the tooltip is disabled.
   */
  withoutTooltip?: boolean;
  /**
   * The icon displayed inside the avatar.
   */
  icon?: SubIcon;
  /**
   * The type of the avatar.
   */
  type?: AvatarType;
  /**
   * Class name applied to the text inside the avatar.
   */
  textClassName?: string;
  /**
   * Class name applied to the avatar content wrapper.
   */
  avatarContentWrapperClassName?: string;
  /**
   * The background color of the avatar.
   */
  backgroundColor?: ElementAllowedColor;
  /**
   * A custom background color.
   */
  customBackgroundColor?: string;
  /**
   * The ARIA role of the avatar.
   */
  role?: AriaRole;
  /**
   * Determines which element exposes the avatar's accessible name (`aria-label`) and `role`.
   *
   * `"content"` (default) applies them to the inner content element (image, icon or text), which leaves the
   * element that actually receives keyboard focus an unnamed generic.
   * `"focusableElement"` applies them to the focusable element itself, so assistive technology announces a
   * name and a role when the avatar is focused (WCAG 2.1 AA, 4.1.2 Name, Role, Value). When no `role` is
   * supplied and the avatar is focusable without an `onClick`, `role="button"` is used, since such an avatar
   * is focusable only to reveal its tooltip.
   */
  ariaTarget?: AvatarAriaTarget;
  /**
   * The size of the avatar.
   */
  size?: AvatarSize;
  /**
   * A custom size in pixels.
   */
  customSize?: number;
  /**
   * The tab index of the avatar.
   */
  tabIndex?: number;
  /**
   * If true, the avatar is hidden from assistive technologies.
   */
  "aria-hidden"?: boolean;
  /**
   * If true, the avatar is disabled.
   */
  disabled?: boolean;
  /**
   * If true, renders the avatar as a square instead of a circle.
   */
  square?: boolean;
  /**
   * Props for the top-left badge.
   */
  topLeftBadgeProps?: AvatarBadgeProps;
  /**
   * Props for the top-right badge.
   */
  topRightBadgeProps?: AvatarBadgeProps;
  /**
   * Props for the bottom-left badge.
   */
  bottomLeftBadgeProps?: AvatarBadgeProps;
  /**
   * Props for the bottom-right badge.
   */
  bottomRightBadgeProps?: AvatarBadgeProps;
  /**
   * If true, removes the avatar's border.
   */
  withoutBorder?: boolean;
  /**
   * Callback fired when the avatar is clicked.
   */
  onClick?: (event: React.MouseEvent | React.KeyboardEvent, avatarId: string) => void;
}

const Avatar = ({
  id,
  type = "text",
  className,
  avatarContentWrapperClassName,
  textClassName = "",
  size = "large",
  src,
  icon,
  text,
  tooltipProps,
  "aria-label": ariaLabel,
  withoutTooltip = false,
  role,
  ariaTarget = "content",
  backgroundColor = "chili-blue",
  square,
  disabled,
  tabIndex,
  "aria-hidden": ariaHidden = false,
  topLeftBadgeProps,
  topRightBadgeProps,
  bottomLeftBadgeProps,
  bottomRightBadgeProps,
  withoutBorder = false,
  customSize = null,
  customBackgroundColor = null,
  onClick,
  "data-testid": dataTestId
}: AvatarProps) => {
  const backgroundColorStyle = useMemo(() => {
    if (customBackgroundColor) return { backgroundColor: customBackgroundColor };
    return src ? {} : { backgroundColor: getElementColor(backgroundColor) };
  }, [src, backgroundColor, customBackgroundColor]);
  const sizeStyle = useMemo(() => {
    return customSize ? { height: customSize, width: customSize } : {};
  }, [customSize]);

  const overrideTooltipProps = useMemo(() => {
    if (withoutTooltip) return undefined;

    if (tooltipProps) {
      return { content: ariaLabel, ...tooltipProps };
    } else {
      return { content: ariaLabel };
    }
  }, [ariaLabel, tooltipProps, withoutTooltip]);

  const badgesContainer = useMemo(() => {
    const badges = [];
    if (!isNil(topLeftBadgeProps)) {
      badges.push(
        <div key="top-left-badge" className={cx(styles.badge, styles.badgeTopLeft)}>
          <AvatarBadge size={size} {...topLeftBadgeProps} />
        </div>
      );
    }
    if (!isNil(topRightBadgeProps)) {
      badges.push(
        <div key="top-right-badge" className={cx(styles.badge, styles.badgeTopRight)}>
          <AvatarBadge size={size} {...topRightBadgeProps} />
        </div>
      );
    }
    if (!isNil(bottomLeftBadgeProps)) {
      badges.push(
        <div key="bottom-left-badge" className={cx(styles.badge, styles.badgeBottomLeft)}>
          <AvatarBadge size={size} {...bottomLeftBadgeProps} />
        </div>
      );
    }
    if (!isNil(bottomRightBadgeProps)) {
      badges.push(
        <div key="bottom-right-bade" className={cx(styles.badge, styles.badgeBottomRight)}>
          <AvatarBadge size={size} {...bottomRightBadgeProps} />
        </div>
      );
    }

    return badges.length > 0 ? <div className={cx(styles.badges)}>{badges}</div> : null;
  }, [size, topLeftBadgeProps, topRightBadgeProps, bottomLeftBadgeProps, bottomRightBadgeProps]);

  const defaultTabIndex = useMemo(() => {
    if (!disabled && (onClick || overrideTooltipProps?.content)) {
      return 0;
    }
    return -1;
  }, [disabled, onClick, overrideTooltipProps?.content]);

  const overrideTabIndex = tabIndex ?? defaultTabIndex;

  const isAriaTargetFocusableElement = ariaTarget === "focusableElement";
  // A clickable avatar is already wrapped in a ClickableWrapper that renders role="button", so synthesising a
  // role here would nest one button inside another.
  const focusableElementRole = isAriaTargetFocusableElement
    ? role ?? (overrideTabIndex >= 0 && !onClick ? "button" : undefined)
    : undefined;

  const clickHandler = useCallback(
    (event: React.MouseEvent | React.KeyboardEvent) => {
      event.preventDefault();
      if (onClick) {
        onClick(event, id);
      }
    },
    [onClick, id]
  );

  return (
    <div
      id={id}
      data-testid={dataTestId || getTestId(ComponentDefaultTestId.AVATAR, id)}
      className={cx(styles.avatar, styles[size], className)}
      style={sizeStyle}
      data-vibe={ComponentVibeId.AVATAR}
    >
      <ClickableWrapper
        isClickable={!!onClick}
        clickableProps={{
          onClick: clickHandler,
          tabIndex: -1,
          className: styles.clickableWrapper
        }}
      >
        <Tooltip showTrigger={["focus", "mouseenter"]} hideTrigger={["blur", "mouseleave"]} {...overrideTooltipProps}>
          <div
            className={cx(
              styles.circle,
              getStyle(styles, camelCase("circle--" + type)),
              {
                [styles.disabled]: disabled,
                [styles.square]: square,
                [styles.withoutBorder]: withoutBorder
              },
              avatarContentWrapperClassName
            )}
            aria-hidden={ariaHidden}
            aria-label={isAriaTargetFocusableElement ? ariaLabel : undefined}
            role={focusableElementRole}
            tabIndex={overrideTabIndex}
            style={{ ...backgroundColorStyle }}
          >
            <AvatarContent
              type={type}
              size={size}
              src={src}
              icon={icon}
              text={text}
              // an image still needs its `alt`; on the other types the label would duplicate the name already
              // exposed by the focusable element
              aria-label={isAriaTargetFocusableElement && type !== "img" ? undefined : ariaLabel}
              role={isAriaTargetFocusableElement ? undefined : role}
              textClassName={textClassName}
            />
          </div>
          {badgesContainer}
        </Tooltip>
      </ClickableWrapper>
    </div>
  );
};

export default Avatar;
