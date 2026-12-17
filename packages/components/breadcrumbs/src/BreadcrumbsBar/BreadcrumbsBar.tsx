import React, { type ReactElement } from "react";
import cx from "classnames";
import { ComponentDefaultTestId, getTestId, ComponentVibeId, type VibeComponentProps } from "@vibe/shared";
import { NavigationChevronRight } from "@vibe/icons";
import { type BreadcrumbsBarType } from "./Breadcrumbs.types";
import { type BreadcrumbItemProps } from "./BreadcrumbItem/BreadcrumbItem";
import styles from "./BreadcrumbsBar.module.scss";
import { type BreadcrumbMenuProps } from "./BreadcrumbMenu/BreadcrumbMenu";

export interface BreadcrumbBarProps extends VibeComponentProps {
  /**
   * The type of the breadcrumb bar, determining if it is navigational or for indication only.
   */
  type: BreadcrumbsBarType;
  /**
   * The breadcrumb items displayed in the bar.
   */
  children:
    | ReactElement<BreadcrumbItemProps | BreadcrumbMenuProps>
    | ReactElement<BreadcrumbItemProps | BreadcrumbMenuProps>[];
}

const BreadcrumbsBar = ({
  className,
  children,
  type = "indication",
  id,
  "data-testid": dataTestId
}: BreadcrumbBarProps) => (
  <nav
    aria-label="Breadcrumb"
    className={cx(styles.breadcrumbsBar, className)}
    id={id}
    data-testid={dataTestId || getTestId(ComponentDefaultTestId.BREADCRUMBS_BAR, id)}
    data-vibe={ComponentVibeId.BREADCRUMBS_BAR}
  >
    <ol>
      {children &&
        React.Children.map(children, (child, index) =>
          React.isValidElement(child)
            ? [
                index > 0 && (
                  <li className={styles.separatorListItem} aria-hidden="true">
                    <NavigationChevronRight className={styles.separatorIcon} size="14" aria-hidden="true" />
                  </li>
                ),
                React.cloneElement(child, {
                  ...child?.props,
                  isClickable: type !== "indication"
                })
              ]
            : null
        )}
    </ol>
  </nav>
);

export default BreadcrumbsBar;
