import React from "react";
import cx from "classnames";
import { camelCase } from "es-toolkit";
import { getStyle, ComponentDefaultTestId, getTestId, type VibeComponentProps } from "@vibe/shared";
import { Text } from "@vibe/typography";
import { type MenuTitleCaptionPosition } from "./MenuTitle.type";
import styles from "./MenuTitle.module.scss";

export interface MenuTitleProps extends VibeComponentProps {
  /**
   * The caption text displayed alongside the title.
   */
  caption?: string | React.ReactNode;
  /**
   * The position of the caption relative to the title.
   */
  captionPosition?: MenuTitleCaptionPosition;
  /**
   * Set by Menu when it renders the title. Inside a Menu the title renders as an `li` hidden from
   * assistive technology, with its caption as a `span`, so Menu's `ul` only contains list items and
   * screen readers don't count the title as a menu item. A captioned title at the top names the menu.
   */
  menuRef?: React.RefObject<HTMLElement>;
}

const MenuTitle = ({
  className,
  caption = "",
  captionPosition = "bottom",
  menuRef,
  id,
  "data-testid": dataTestId
}: MenuTitleProps) => {
  // Rendered by Menu, the title sits inside its ul, which may only contain li elements.
  const isInMenu = Boolean(menuRef);
  const renderCaptionIfNeeded = () => {
    if (caption) {
      const CaptionElement = isInMenu ? "span" : "label";
      return (
        <CaptionElement
          className={cx(styles.titleCaption, getStyle(styles, camelCase("title__caption--" + captionPosition)))}
          id={id}
          data-testid={dataTestId || getTestId(ComponentDefaultTestId.MENU_TITLE_CAPTION, id)}
        >
          {caption}
        </CaptionElement>
      );
    }
  };
  return (
    <Text
      color="secondary"
      type="text2"
      element={isInMenu ? "li" : undefined}
      aria-hidden={isInMenu || undefined}
      className={cx(styles.title, { [styles.titleListItem]: isInMenu }, className)}
      data-testid={dataTestId || getTestId(ComponentDefaultTestId.MENU_TITLE, id)}
    >
      {renderCaptionIfNeeded()}
    </Text>
  );
};

Object.assign(MenuTitle, {
  isMenuChild: true,
  isMenuTitle: true
});

export default MenuTitle;
