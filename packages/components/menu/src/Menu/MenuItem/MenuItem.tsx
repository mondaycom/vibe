import React, { type AriaAttributes, type ForwardedRef, type ReactElement, forwardRef, useMemo, useRef } from "react";
import { Tooltip, type TooltipProps } from "@vibe/tooltip";
import { type IconType, type SubIcon } from "@vibe/icon";
import { useIsOverflowing } from "@vibe/hooks";
import { type VibeComponentProps } from "@vibe/shared";
import { type CloseMenuOption, type MenuChild } from "../Menu/MenuConstants";
import { Label } from "@vibe/label";
import styles from "./MenuItem.module.scss";
import BaseMenuItem from "./components/BaseMenuItem/BaseMenuItem";
import MenuItemIcon from "./components/MenuItemIcon/MenuItemIcon";
import { type TooltipPositions } from "@vibe/tooltip";
import { type SubmenuPosition } from "./MenuItem.types";
import { Flex } from "@vibe/layout";
import { Info } from "@vibe/icons";

export interface MenuItemProps extends VibeComponentProps {
  /**
   * The title of the menu item.
   */
  title?: string;
  /**
   * The label displayed alongside the title.
   */
  label?: string | React.ReactElement<typeof Label>;
  /**
   * The icon displayed in the menu item.
   */
  icon?: SubIcon;
  /**
   * The type of icon.
   */
  iconType?: IconType;
  /**
   * The background color of the icon.
   */
  iconBackgroundColor?: string;
  /**
   * The right icon to be displayed.
   */
  rightIcon?: SubIcon;
  /**
   * The type of right icon.
   */
  rightIconType?: IconType;
  /**
   * The background color of the right icon.
   */
  rightIconBackgroundColor?: string;
  /**
   * Class name applied to the icon wrapper.
   */
  rightIconWrapperClassName?: string;
  /**
   * If true, the menu item is disabled.
   */
  disabled?: boolean;
  /**
   * If true with `disabled`, the item stays in keyboard navigation, announces as disabled,
   * shows a focus ring, and a non-colour Info cue. Activation and submenu open stay blocked.
   * Default keeps current skip-disabled keyboard behavior.
   */
  accessibleDisabled?: boolean;
  /**
   * The reason for disabling the item, shown in a tooltip.
   */
  disableReason?: string;
  /**
   * If true, the menu item is selected.
   */
  selected?: boolean;
  /**
   * Callback fired when the menu item is clicked.
   */
  onClick?: (event: React.MouseEvent | React.KeyboardEvent) => void;
  /**
   * The active item index in the menu.
   */
  activeItemIndex?: number;
  /**
   * Callback to set the active item index.
   */
  setActiveItemIndex?: (index: number) => void;
  /**
   * The index of the menu item.
   */
  index?: number;
  /**
   * The key of the menu item.
   */
  key?: string;
  /**
   * If true, the parent menu is visible.
   */
  isParentMenuVisible?: boolean;
  /**
   * Callback to reset the open submenu index.
   */
  resetOpenSubMenuIndex?: () => void;
  /**
   * If true, a submenu is open.
   */
  hasOpenSubMenu?: boolean;
  /**
   * Callback to open or close a submenu by index.
   */
  setSubMenuIsOpenByIndex?: (index: number, isOpen: boolean) => void;
  /**
   * If true, document event listeners are used for handling interactions.
   */
  useDocumentEventListeners?: boolean;
  /**
   * The tooltip content for the menu item.
   */
  tooltipContent?: string;
  /**
   * The position of the tooltip.
   */
  tooltipPosition?: TooltipPositions;
  /**
   * The delay in milliseconds before the tooltip shows.
   */
  tooltipShowDelay?: number;
  /**
   * Additional props for customizing the tooltip.
   */
  tooltipProps?: Partial<TooltipProps>;
  /**
   * Callback fired when the mouse leaves the item.
   */
  onMouseLeave?: (event: React.MouseEvent) => void;
  /**
   * Callback fired when the mouse enters the item.
   */
  onMouseEnter?: (event: React.MouseEvent) => void;
  /**
   * Class name applied to the icon wrapper.
   */
  iconWrapperClassName?: string;
  /**
   * If true, the menu item starts as selected.
   */
  isInitialSelectedState?: boolean;
  /**
   * If true, the menu scrolls to ensure visibility.
   */
  shouldScrollMenu?: boolean;
  /**
   * Function to close the menu with a given option.
   */
  closeMenu?: (option: CloseMenuOption) => void;
  /**
   * Reference to the menu container.
   */
  menuRef?: React.RefObject<HTMLElement>;
  /**
   * The submenu, if applicable. Must be a single `Menu` element.
   */
  children?: MenuChild;
  /**
   * If true, enables a split menu item interaction where the main area triggers an action,
   * while the icon button opens the submenu.
   */
  splitMenuItem?: boolean;
  /**
   * The label of the menu item for accessibility.
   */
  "aria-label"?: AriaAttributes["aria-label"];
  /**
   * The type of popup the menu item opens, for assistive technologies.
   * Defaults to `true` (a menu) when a `Menu` submenu is passed as children, and is omitted otherwise.
   * Set to `"dialog"` (or another popup type) when the item opens something other than a menu,
   * or to `false` to suppress it.
   */
  "aria-haspopup"?: AriaAttributes["aria-haspopup"];
  /**
   * The position of a submenu relative to the menu item.
   */
  submenuPosition?: SubmenuPosition;
  /**
   * If true, automatically repositions the submenu when its content changes.
   */
  autoAdjustOnSubMenuContentResize?: boolean;
  /**
   * If true, the submenu is rendered in a portal on `document.body` so a scrolling or clipped ancestor can't cut it off.
   * The portaled submenu is no longer inside the menu's DOM, so menu-scoped selectors don't reach it.
   */
  shouldPortalSubMenu?: boolean;
}

export interface MenuItemTitleComponentProps extends Omit<MenuItemProps, "title"> {
  title: ReactElement;
  "aria-label": NonNullable<AriaAttributes["aria-label"]>;
}

const MenuItem = forwardRef(
  (
    {
      className,
      iconWrapperClassName,
      rightIconWrapperClassName,
      title = "",
      label = "",
      icon = "",
      rightIcon = "",
      rightIconType,
      rightIconBackgroundColor,
      iconType,
      iconBackgroundColor,
      disabled = false,
      accessibleDisabled = false,
      disableReason,
      selected = false,
      key,
      children,
      tooltipContent,
      tooltipPosition = "right",
      tooltipShowDelay = 300,
      tooltipProps,
      ...baseMenuProps
    }: MenuItemProps | MenuItemTitleComponentProps,
    ref: ForwardedRef<HTMLElement>
  ) => {
    const titleRef = useRef();
    const isAccessibleDisabled = disabled && accessibleDisabled;

    const isTitleHoveredAndOverflowing = useIsOverflowing({ ref: titleRef });
    const shouldShowTooltip = isTitleHoveredAndOverflowing || disabled || tooltipContent;

    const finalTooltipContent = useMemo(() => {
      if (disabled) return disableReason;
      if (tooltipContent) return tooltipContent;
      return title;
    }, [disableReason, disabled, title, tooltipContent]);

    const renderLabel = useMemo(() => {
      if (!label) return;
      if (typeof label === "string") {
        return <Label kind="line" text={label} />;
      }
      if (React.isValidElement(label) && label.type === Label) {
        return label;
      }
    }, [label]);

    return (
      <Tooltip
        content={shouldShowTooltip ? finalTooltipContent : null}
        position={tooltipPosition}
        showDelay={tooltipShowDelay}
        {...tooltipProps}
      >
        <BaseMenuItem
          key={key}
          ref={ref}
          subMenu={children}
          className={className}
          disabled={disabled}
          accessibleDisabled={accessibleDisabled}
          selected={selected}
          {...baseMenuProps}
        >
          {Boolean(icon) && (
            <MenuItemIcon
              icon={icon}
              type={iconType}
              disabled={disabled}
              selected={selected}
              backgroundColor={iconBackgroundColor}
              wrapperClassName={iconWrapperClassName}
            />
          )}
          <div ref={titleRef} className={styles.title}>
            {title}
          </div>
          <Flex gap="xs">
            {Boolean(rightIcon) && !children && (
              <MenuItemIcon
                icon={rightIcon}
                type={rightIconType}
                disabled={disabled}
                selected={selected}
                backgroundColor={rightIconBackgroundColor}
                isRightIcon={true}
                wrapperClassName={rightIconWrapperClassName}
              />
            )}
            {isAccessibleDisabled && (
              <MenuItemIcon icon={Info} type="svg" disabled={disabled} selected={false} isRightIcon />
            )}
            {renderLabel}
          </Flex>
        </BaseMenuItem>
      </Tooltip>
    );
  }
);

Object.assign(MenuItem, {
  isSelectable: true,
  isMenuChild: true
});

export default MenuItem;
