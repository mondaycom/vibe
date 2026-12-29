import { type EndElement, type StartElement } from "./BaseItem.types";
import { Text, type TextType } from "@vibe/typography";
import React from "react";
import { Avatar } from "@vibe/avatar";
import styles from "./BaseItem.module.scss";
import { Icon } from "@vibe/icon";

export function renderSideElement(
  element: StartElement | EndElement,
  disabled: boolean,
  textVariant: TextType,
  selected = false
): React.ReactNode {
  switch (element.type) {
    case "avatar":
      return (
        <Avatar
          className={styles.avatar}
          src={element.value}
          withoutBorder
          square={element.square}
          type="img"
          customSize={20}
          disabled={disabled}
        />
      );

    case "icon":
      return (
        <Icon
          className={styles.icon}
          icon={element.value}
          size={20}
          label={element["aria-label"]}
          tabindex={element["aria-label"] ? -1 : undefined}
        />
      );

    case "indent":
      return <div className={styles.indent} />;

    case "suffix":
      // Secondary fails 4.5:1 on selected fills — primary on selected only.
      // Disabled wins over selected so the suffix keeps disabled text (inherit).
      return (
        <Text
          type={textVariant}
          color={disabled ? "inherit" : selected ? "primary" : "secondary"}
          style={{ maxWidth: "112px" }}
        >
          {element.value}
        </Text>
      );

    case "custom":
      return element.render();
  }
}
