import React from "react";
import { isNil } from "es-toolkit";
import { Button, type ButtonProps } from "@vibe/button";
import { Tooltip } from "@vibe/tooltip";
import { type MoveBy } from "@vibe/shared";
import { type TooltipPositions } from "@vibe/tooltip";
import styles from "./ButtonGroup.module.scss";

export interface ButtonWrapperProps extends ButtonProps {
  /**
   * The content of the tooltip.
   */
  tooltipContent?: string;
  /**
   * The position of the tooltip relative to the button.
   */
  tooltipPosition?: TooltipPositions;
  /**
   * The delay in milliseconds before the tooltip hides.
   */
  tooltipHideDelay?: number;
  /**
   * The delay in milliseconds before the tooltip shows.
   */
  tooltipShowDelay?: number;
  /**
   * CSS selector for the tooltip container.
   */
  tooltipContainerSelector?: string;
  /**
   * Adjusts the tooltip position.
   */
  tooltipMoveBy?: MoveBy;
  /**
   * If true, makes the button take the full width of its container.
   */
  fullWidth?: boolean;
}

export const ButtonWrapper = React.forwardRef<HTMLButtonElement, ButtonWrapperProps>(
  (
    {
      tooltipContent,
      tooltipPosition,
      tooltipHideDelay,
      tooltipShowDelay,
      tooltipContainerSelector,
      tooltipMoveBy,
      fullWidth,
      className,
      ...otherProps
    },
    ref
  ) => {
    const button = <Button {...otherProps} className={className} ref={ref} />;

    if (!isNil(tooltipContent)) {
      return (
        <Tooltip
          moveBy={tooltipMoveBy}
          position={tooltipPosition}
          hideDelay={tooltipHideDelay}
          showDelay={tooltipShowDelay}
          content={tooltipContent}
          showTrigger={["mouseenter"]}
          hideTrigger={["mouseleave"]}
          containerSelector={tooltipContainerSelector}
          referenceWrapperClassName={fullWidth ? styles.fullWidth : undefined}
        >
          {button}
        </Tooltip>
      );
    }

    // Always wrap in a div when fullWidth to ensure consistent structure
    if (fullWidth) {
      return <div className={styles.fullWidth}>{button}</div>;
    }

    return button;
  }
);
