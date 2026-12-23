import React, { forwardRef, Fragment, type ReactElement, useEffect, useMemo, useRef, useState } from "react";
import cx from "classnames";
import { type DialogAnimationType, type DialogMiddleware, type DialogTriggerEvent } from "@vibe/dialog";
import {
  useMergeRef,
  useIsomorphicLayoutEffect,
  type ElementContent,
  type VibeComponentProps,
  type MoveBy,
  ComponentDefaultTestId,
  getTestId
} from "@vibe/shared";
import { Tooltip, type TooltipPositions } from "@vibe/tooltip";
import { IconButton } from "@vibe/icon-button";
import { CloseSmall } from "@vibe/icons";
import TipseenTitle from "./TipseenTitle";
import { TIPSEEN_CLOSE_BUTTON_ARIA_LABEL } from "./TipseenConstants";
import { type TipseenCloseButtonTheme, type TipseenColor } from "./Tipseen.types";
import { Text } from "@vibe/typography";
import styles from "./Tipseen.module.scss";

export interface TipseenProps extends VibeComponentProps {
  /**
   * Class name applied to the Tipseen title.
   */
  titleClassName?: string;
  /**
   * The position of the Tipseen relative to the target element.
   */
  position?: TooltipPositions;
  /**
   * The animation type used for showing/hiding the Tipseen.
   */
  animationType?: DialogAnimationType;
  /**
   * The delay in milliseconds before hiding the Tipseen.
   */
  hideDelay?: number;
  /**
   * The delay in milliseconds before showing the Tipseen.
   */
  showDelay?: number;
  /**
   * The title text of the Tipseen.
   */
  title?: string;
  /**
   * If true, hides the close button.
   */
  hideCloseButton?: boolean;
  /**
   * The child element that triggers the Tipseen.
   */
  children?: ReactElement;
  /**
   * The CSS selector of the container where the Tipseen should be rendered.
   */
  containerSelector?: string;
  /**
   * Events that trigger hiding the Tipseen.
   */
  hideTrigger?: DialogTriggerEvent | Array<DialogTriggerEvent>;
  /**
   * Events that trigger showing the Tipseen.
   */
  showTrigger?: DialogTriggerEvent | Array<DialogTriggerEvent>;
  /**
   * The width of the Tipseen.
   */
  width?: number;
  /**
   * Offset values for positioning adjustments.
   */
  moveBy?: MoveBy;
  /**
   * If true, hides the Tipseen when the reference element is hidden.
   */
  hideWhenReferenceHidden?: boolean;
  /**
   * Custom Floating UI middleware for positioning logic.
   * @see https://floating-ui.com/docs/middleware
   */
  middleware?: DialogMiddleware[];
  /**
   * Class name applied to the reference wrapper element.
   */
  referenceWrapperClassName?: string;
  /**
   * If false, hides the arrow of the Tipseen.
   */
  tip?: boolean;
  /**
   * Class name applied to the Tipseen arrow.
   */
  tooltipArrowClassName?: string;
  /**
   * The aria-label for the close button.
   */
  closeAriaLabel?: string;
  /**
   * Callback fired when the Tipseen is closed.
   */
  onClose?: (event?: React.MouseEvent<HTMLButtonElement>) => void;
  /**
   * The content displayed inside the Tipseen.
   */
  content: ElementContent;
  /**
   * The theme of the Tipseen close button.
   */
  closeButtonTheme?: TipseenCloseButtonTheme;
  /**
   * If true, renders the Tipseen as a floating element without a reference.
   */
  floating?: boolean;
  /**
   * The color theme of the Tipseen.
   */
  color?: TipseenColor;
  /**
   * If true, moves focus into the Tipseen when it is shown and returns focus to the previously focused
   * element when it is dismissed, so its controls (e.g. close and submit buttons) are reachable by keyboard.
   * Tipseen opens without user action, so only enable this where taking focus on show is expected.
   */
  shouldManageFocus?: boolean;
}

export const TipseenContext = React.createContext<TipseenColor>("primary");

const TipseenFocusScope = ({ children }: { children: React.ReactNode }) => {
  const scopeRef = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const scope = scopeRef.current;
    const returnTarget = document.activeElement as HTMLElement | null;
    scope?.focus({ preventScroll: true });

    return () => {
      const active = document.activeElement;
      // Only restore when dismissing the tip dropped focus; never pull focus back from elsewhere.
      const wasFocusDropped = !active || active === document.body || !active.isConnected || scope?.contains(active);
      if (wasFocusDropped && returnTarget && returnTarget !== document.body && returnTarget.isConnected) {
        returnTarget.focus({ preventScroll: true });
      }
    };
  }, []);

  return (
    <div ref={scopeRef} tabIndex={-1} className={styles.focusScope}>
      {children}
    </div>
  );
};

const Tipseen = forwardRef(
  (
    {
      className,
      id,
      position = "bottom",
      animationType = "expand",
      hideDelay = 0,
      showDelay = 100,
      title,
      titleClassName,
      hideCloseButton,
      closeButtonTheme = "light",
      onClose,
      closeAriaLabel,
      children = null,
      content,
      containerSelector,
      hideTrigger = [],
      showTrigger = [],
      width,
      moveBy,
      hideWhenReferenceHidden = false,
      middleware,
      referenceWrapperClassName,
      tip = true,
      tooltipArrowClassName,
      floating = false,
      color: colorProp,
      shouldManageFocus = false,
      "data-testid": dataTestId
    }: TipseenProps,
    ref: React.ForwardedRef<HTMLElement>
  ) => {
    const color = colorProp ?? "inverted";

    const defaultDelayOpen =
      Array.isArray(showTrigger) && Array.isArray(hideTrigger) && showTrigger.length === 0 && showDelay > 0;

    const componentRef = useRef(null);
    const mergedRef = useMergeRef(ref, componentRef);
    const [delayedOpen, setDelayOpen] = useState(!defaultDelayOpen);
    const overrideCloseAriaLabel = closeAriaLabel || TIPSEEN_CLOSE_BUTTON_ARIA_LABEL;

    useEffect(() => {
      let timeout: NodeJS.Timeout;
      if (showDelay) {
        timeout = setTimeout(() => {
          setDelayOpen(true);
        }, showDelay);
      }
      return () => {
        clearTimeout(timeout);
      };
    }, [showDelay, setDelayOpen]);

    const textColor = useMemo(() => {
      return color === "inverted" ? "onInverted" : "onPrimary";
    }, [color]);
    const closeButtonColor = useMemo(() => {
      if (closeButtonTheme === "light") {
        return color === "inverted" ? "on-inverted-background" : "on-primary-color";
      } else {
        return closeButtonTheme;
      }
    }, [color, closeButtonTheme]);

    const TipseenWrapper = ref || id ? "div" : Fragment;
    const wrapperProps =
      TipseenWrapper === "div"
        ? { ref: mergedRef, id, "data-testid": dataTestId || getTestId(ComponentDefaultTestId.TIPSEEN, id) }
        : {};

    const tooltipContentChildren = (
      <>
        <div className={cx(styles.tipseenHeader)}>
          {hideCloseButton ? null : (
            <IconButton
              hideTooltip
              className={cx(styles.tipseenCloseButton, {
                [styles.dark]: closeButtonTheme === "dark" || closeButtonTheme === "fixed-dark"
              })}
              onClick={onClose}
              size="xs"
              kind="tertiary"
              // @ts-ignore
              color={closeButtonColor}
              aria-label={overrideCloseAriaLabel}
              icon={CloseSmall}
            />
          )}
          <TipseenTitle text={title} className={cx(styles.tipseenTitle, titleClassName)} />
        </div>
        <Text color={textColor} type="text2" element="div" ellipsis={false} className={cx(styles.tipseenContent)}>
          <TipseenContext.Provider value={color}>{content}</TipseenContext.Provider>
        </Text>
      </>
    );
    const tooltipContent = shouldManageFocus ? (
      <TipseenFocusScope>{tooltipContentChildren}</TipseenFocusScope>
    ) : (
      <div>{tooltipContentChildren}</div>
    );

    return (
      <TipseenWrapper {...wrapperProps}>
        <Tooltip
          className={cx(styles.tipseenWrapper, className, {
            [styles.tipseenWrapperWithoutCustomWidth]: !width,
            [styles.floating]: floating
          })}
          maxWidth={width}
          arrowClassName={tooltipArrowClassName}
          style={width ? { width } : undefined}
          shouldShowOnMount={!defaultDelayOpen}
          position={position}
          animationType={animationType}
          hideDelay={hideDelay}
          showDelay={0}
          hideTrigger={hideTrigger}
          showTrigger={showTrigger}
          showOnDialogEnter={false}
          content={tooltipContent}
          theme={color === "inverted" ? "dark" : "primary"}
          containerSelector={containerSelector}
          disableDialogSlide={false}
          moveBy={moveBy}
          hideWhenReferenceHidden={hideWhenReferenceHidden}
          middleware={middleware}
          referenceWrapperClassName={referenceWrapperClassName}
          tip={tip && !floating}
          open={defaultDelayOpen ? delayedOpen : undefined}
          forceRenderWithoutChildren={floating}
        >
          {children}
        </Tooltip>
      </TipseenWrapper>
    );
  }
);

export default Tipseen;
