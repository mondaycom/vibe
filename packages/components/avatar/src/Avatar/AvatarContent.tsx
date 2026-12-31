import { camelCase } from "es-toolkit";
import { getStyle, ComponentDefaultTestId, getTestId, type VibeComponentProps } from "@vibe/shared";
import cx from "classnames";
import React from "react";
import { type AvatarSize, type AvatarType } from "./Avatar.types";
import { Icon, type SubIcon } from "@vibe/icon";
import styles from "./AvatarContent.module.scss";

export interface AvatarContentProps extends VibeComponentProps {
  /**
   * The image source when the type is set to `img`.
   */
  src?: string;
  /**
   * The type of content displayed inside the avatar.
   */
  type?: AvatarType;
  /**
   * The size of the avatar content.
   */
  size?: AvatarSize;
  /**
   * The ARIA role of the content.
   */
  role?: string;
  /**
   * The label of the content for accessibility.
   */
  "aria-label"?: string;
  /**
   * The icon displayed when the type is set to `icon`.
   */
  icon?: SubIcon;
  /**
   * Class name applied to the text content.
   */
  textClassName?: string;
  /**
   * The text displayed when the type is set to `text`.
   */
  text?: string;
}

const AvatarContent = ({
  type = "text",
  src,
  icon,
  text,
  "aria-label": ariaLabel,
  role,
  size = "large",
  textClassName = "",
  id,
  "data-testid": dataTestId
}: AvatarContentProps) => {
  const className = cx(
    getStyle(styles, camelCase("content_" + type)),
    getStyle(styles, camelCase("content_" + type + "--" + size))
  );
  switch (type) {
    case "img":
      return (
        <img
          role={role}
          alt={ariaLabel}
          src={src}
          className={className}
          id={id}
          data-testid={dataTestId || getTestId(ComponentDefaultTestId.AVATAR_CONTENT, id)}
        />
      );
    case "icon":
      return (
        <Icon
          icon={icon}
          label={ariaLabel}
          // role={role}
          // Icon makes a labelled icon a tab stop by default; the avatar circle is already the focus target
          tabindex={ariaLabel ? -1 : undefined}
          className={className}
          aria-hidden={false}
          id={id}
          data-testid={dataTestId || getTestId(ComponentDefaultTestId.AVATAR_CONTENT, id)}
        />
      );
    case "text":
      return (
        <span
          aria-label={ariaLabel}
          role={role ?? (ariaLabel ? "img" : undefined)}
          className={cx(className, textClassName)}
          id={id}
          data-testid={dataTestId || getTestId(ComponentDefaultTestId.AVATAR_CONTENT, id)}
        >
          {text}
        </span>
      );
    default:
      return null;
  }
};

export default AvatarContent;
