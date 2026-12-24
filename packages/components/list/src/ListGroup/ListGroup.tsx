import cx from "classnames";
import React, { forwardRef } from "react";
import { ComponentDefaultTestId, ComponentVibeId, getTestId } from "@vibe/shared";
import { Text } from "@vibe/typography";
import { type ListGroupProps } from "./ListGroup.types";
import titleStyles from "../ListTitle/ListTitle.module.scss";
import styles from "./ListGroup.module.scss";

const ListGroup = forwardRef(
  (
    { className, id, title, children, component = "div", "data-testid": dataTestId }: ListGroupProps,
    ref: React.ForwardedRef<HTMLElement>
  ) => {
    const titleId = id ? `${id}-title` : undefined;
    const testId = dataTestId || getTestId(ComponentDefaultTestId.LIST_GROUP, id);
    const groupTitle = (
      <Text
        element={component === "li" ? "li" : "div"}
        type="text1"
        weight="medium"
        role="none"
        id={titleId}
        className={titleStyles.listTitle}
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
          className={cx(styles.listGroup, className)}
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
        className={cx(styles.listGroup, className)}
        data-testid={testId}
        data-vibe={ComponentVibeId.LIST_GROUP}
      >
        {groupTitle}
        {children}
      </div>
    );
  }
);

Object.assign(ListGroup, {
  displayName: "ListGroup"
});

export default ListGroup;
