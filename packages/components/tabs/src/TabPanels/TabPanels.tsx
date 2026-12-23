import cx from "classnames";
import { camelCase } from "es-toolkit";
import React, { forwardRef, type ReactElement, useMemo, useRef } from "react";
import { useMergeRef, getStyle, type VibeComponentProps, ComponentDefaultTestId, getTestId } from "@vibe/shared";
import { type TabPanelsAnimationDirection } from "./TabPanels.types";
import { type TabPanelProps } from "../TabPanel/TabPanel";

import styles from "./TabPanels.module.scss";

export interface TabPanelsProps extends VibeComponentProps {
  /**
   * The index of the currently active tab panel.
   */
  activeTabId?: number;
  /**
   * The animation direction when switching between tab panels.
   */
  animationDirection?: TabPanelsAnimationDirection;
  /**
   * Array of corresponding Tab ids, used as each TabPanel's default aria-labelledby.
   */
  tabIds?: string[];
  /**
   * The child elements representing tab panels.
   */
  children?: ReactElement<TabPanelProps> | ReactElement<TabPanelProps>[];
}

const TabPanels = forwardRef(
  (
    {
      className,
      id,
      activeTabId = 0,
      animationDirection = "rtl",
      tabIds = [],
      children,
      "data-testid": dataTestId
    }: TabPanelsProps,
    ref: React.ForwardedRef<HTMLElement>
  ) => {
    const componentRef = useRef(null);
    const mergedRef = useMergeRef(ref, componentRef);
    const renderedTabs = useMemo(() => {
      return React.Children.map(children, (child, index) => {
        const isActiveTab = activeTabId === index;
        if (!isActiveTab) return null;
        const activeClass = isActiveTab ? "active" : "non-active";
        const animationClass = isActiveTab ? `animation-direction-${animationDirection}` : "";
        return React.cloneElement(child, {
          index,
          ...child.props,
          "aria-labelledby": child.props["aria-labelledby"] || tabIds[index],
          className: cx(
            styles.tabPanel,
            [getStyle(styles, activeClass)],
            [getStyle(styles, camelCase(animationClass))],
            child.props.className
          )
        });
      }).filter(Boolean);
    }, [children, activeTabId, animationDirection, tabIds]);

    return (
      <div
        ref={mergedRef}
        className={cx(styles.tabPanelsWrapper, className)}
        id={id}
        data-testid={dataTestId || getTestId(ComponentDefaultTestId.TAB_PANELS, id)}
      >
        {renderedTabs}
      </div>
    );
  }
);

Object.assign(TabPanels, {
  isTabPanels: true
});

export default TabPanels;
