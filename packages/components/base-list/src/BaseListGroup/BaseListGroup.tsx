import React, { forwardRef } from "react";
import cx from "classnames";
import { ComponentDefaultTestId, ComponentVibeId, getTestId } from "@vibe/shared";
import { Text } from "@vibe/typography";
import { useBaseList } from "../BaseList/context/BaseListContext";
import { type BaseListGroupProps } from "./BaseListGroup.types";
import styles from "./BaseListGroup.module.scss";

const BaseListGroup = forwardRef(
  (
    { className, id, title, children, component = "div", "data-testid": dataTestId }: BaseListGroupProps,
    ref: React.ForwardedRef<HTMLElement>
  ) => {
    const { size = "medium" } = useBaseList();
    const titleId = id ? `${id}-title` : undefined;
    const testId = dataTestId || getTestId(ComponentDefaultTestId.LIST_GROUP, id);
    const groupTitle = (
      <Text
        element={component === "li" ? "li" : "div"}
        type="text1"
        weight="medium"
        role="none"
        id={titleId}
        className={cx(styles.title, styles[size])}
      >
        {title}
      </Text>
    );

    // `li` can't take role="group", so a ul/ol list wraps a group `ul` in a presentational `li`.
    if (component === "li") {
      return (
        <li
          ref={ref as React.ForwardedRef<HTMLLIElement>}
          role="none"
          className={cx(styles.group, className)}
          data-testid={testId}
          data-vibe={ComponentVibeId.LIST_GROUP}
        >
          <ul id={id} role="group" aria-labelledby={titleId} className={styles.items}>
            {groupTitle}
            {children}
          </ul>
        </li>
      );
    }

    return (
      <div
        ref={ref as React.ForwardedRef<HTMLDivElement>}
        id={id}
        role="group"
        aria-labelledby={titleId}
        className={cx(styles.group, className)}
        data-testid={testId}
        data-vibe={ComponentVibeId.LIST_GROUP}
      >
        {groupTitle}
        {children}
      </div>
    );
  }
);

export default BaseListGroup;
