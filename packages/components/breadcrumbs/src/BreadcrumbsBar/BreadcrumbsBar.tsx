import React, { type ReactElement } from "react";
import cx from "classnames";
import { ComponentDefaultTestId, getTestId, ComponentVibeId, type VibeComponentProps } from "@vibe/shared";
import { NavigationChevronRight } from "@vibe/icons";
import { type BreadcrumbsBarSeparatorPlacement, type BreadcrumbsBarType } from "./Breadcrumbs.types";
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
  /**
   * Where the decorative separator chevron is rendered inside the breadcrumb list.
   * `"list-sibling"` renders it as a direct child of the `ol`, next to the breadcrumb `li` elements.
   * `"list-item"` wraps it in its own `aria-hidden` `li`, so the `ol` contains only list items —
   * an ordered list permits no other children, and assistive technology can only expose the
   * breadcrumb list relationship when that holds (WCAG 1.3.1).
   */
  separatorPlacement?: BreadcrumbsBarSeparatorPlacement;
}

const BreadcrumbsBar = ({
  className,
  children,
  type = "indication",
  separatorPlacement = "list-sibling",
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
        React.Children.map(children, (child, index) => {
          if (!React.isValidElement(child)) return null;

          const separator = index > 0 && (
            <NavigationChevronRight className={styles.separatorIcon} size="14" aria-hidden="true" />
          );

          return [
            separator && separatorPlacement === "list-item" ? (
              <li className={styles.separatorListItem} aria-hidden="true">
                {separator}
              </li>
            ) : (
              separator
            ),
            React.cloneElement(child, {
              ...child?.props,
              isClickable: type !== "indication"
            })
          ];
        })}
    </ol>
  </nav>
);

export default BreadcrumbsBar;
