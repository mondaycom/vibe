import React, { type FC, forwardRef, type ReactElement, useRef } from "react";
import cx from "classnames";
import { useMergeRef, type VibeComponentProps, ComponentDefaultTestId, getTestId } from "@vibe/shared";

import styles from "./TabPanel.module.scss";

export interface TabPanelProps extends VibeComponentProps {
  /**
   * The content inside the tab panel.
   */
  children?: ReactElement | ReactElement[] | string;
  /**
   * The index of the tab panel.
   */
  index?: number;
  /**
   * The id of the element that labels the tab panel, usually its associated Tab.
   * Inside TabsContext this defaults to the id of the matching Tab.
   */
  "aria-labelledby"?: string;
}

const TabPanel: FC<TabPanelProps> = forwardRef(
  ({ className, id, children, index, "aria-labelledby": ariaLabelledBy, "data-testid": dataTestId }, ref) => {
    const componentRef = useRef(null);
    const mergedRef = useMergeRef(ref, componentRef);

    return (
      <div
        key={`${id}_${index}`}
        ref={mergedRef}
        className={cx(styles.tabPanelWrapper, className)}
        id={id}
        data-testid={dataTestId || getTestId(ComponentDefaultTestId.TAB_PANEL, id)}
        role="tabpanel"
        aria-labelledby={ariaLabelledBy || undefined}
      >
        {children}
      </div>
    );
  }
);

export default TabPanel;
