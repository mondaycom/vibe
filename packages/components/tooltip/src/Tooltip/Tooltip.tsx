/* eslint-disable react/jsx-props-no-spreading */
import { isFunction } from "es-toolkit";
import { camelCase } from "es-toolkit";
import cx from "classnames";
import React, { type CSSProperties, isValidElement, PureComponent, type ReactElement } from "react";
import { Dialog, type DialogProps } from "@vibe/dialog";
import { type ElementContent, getStyle, ComponentDefaultTestId, getTestId } from "@vibe/shared";
import styles from "./Tooltip.module.scss";
import { Icon, type SubIcon } from "@vibe/icon";
import { Flex } from "@vibe/layout";
import { type TooltipPositions, type TooltipTheme } from "./Tooltip.types";

export type TooltipProps = TooltipBaseProps & (TooltipWithChildrenProps | TooltipWithoutChildrenProps);

interface TooltipWithoutChildrenProps {
  /**
   * If true, the tooltip will be rendered even if there are no children.
   */
  forceRenderWithoutChildren: boolean;
  /**
   * The children elements that the tooltip is attached to.
   */
  children?: ReactElement | Array<ReactElement>;
}

interface TooltipWithChildrenProps {
  /**
   * If true, the tooltip will be rendered even if there are no children.
   */
  forceRenderWithoutChildren?: boolean;
  /**
   * The children elements that the tooltip is attached to.
   */
  children: ReactElement | Array<ReactElement>;
}

interface TooltipBaseProps extends Omit<DialogProps, "position" | "content" | "children"> {
  /**
   * The content displayed inside the tooltip.
   */
  content: ElementContent;
  /**
   * Inline styles applied to the tooltip container.
   */
  style?: CSSProperties;
  /**
   * Class name applied to the tooltip arrow.
   */
  arrowClassName?: string;
  /**
   * The theme of the tooltip.
   */
  theme?: TooltipTheme;
  /**
   * Function to get the container where the tooltip should be rendered.
   */
  getContainer?: () => HTMLElement;
  /**
   * If true, disables the slide animation of the tooltip.
   */
  disableDialogSlide?: boolean;
  /**
   * If true, renders the tooltip without a dialog.
   */
  withoutDialog?: boolean;
  /**
   * Delay in milliseconds before showing the tooltip immediately.
   */
  immediateShowDelay?: number;
  /**
   * If false, hides the arrow of the tooltip.
   */
  tip?: boolean;
  /**
   * Callback fired when the tooltip is hidden.
   */
  onTooltipHide?: () => void;
  /**
   * Callback fired when the tooltip is shown.
   */
  onTooltipShow?: () => void;
  /**
   * The placement of the tooltip relative to the reference element.
   */
  position?: TooltipPositions;
  /**
   * The title of the tooltip.
   */
  title?: string;
  /**
   * The image displayed inside the tooltip.
   */
  image?: string;
  /**
   * The icon displayed next to the title.
   */
  icon?: SubIcon;
  /**
   * The maximum width of the tooltip.
   */
  maxWidth?: number;
  /**
   * The text direction of the tooltip: "ltr", "rtl", or "auto".
   */
  dir?: "ltr" | "rtl" | "auto";
  /**
   * If true, exposes the tooltip to assistive technologies: the tooltip container is given
   * `role="tooltip"` along with the `id` prop, and a visually hidden copy of the content is kept in
   * the DOM and referenced from the trigger via `aria-describedby`. Because the visible tooltip is
   * portaled only while shown, the hidden copy is what lets the description be announced the moment
   * the trigger is focused.
   *
   * Defaults to `false`, which leaves the rendered markup and screen reader announcements unchanged.
   */
  hasAccessibleDescription?: boolean;
}
// When last tooltip was shown in the last 1.5 second - the next tooltip will be shown immediately
const IMMEDIATE_SHOW_THRESHOLD_MS = 1500;

// Fallback source of unique ids for tooltips rendered without an explicit `id`
let tooltipIdCounter = 0;

// Shared state across multiple tooltip instances (i.e last tooltip shown time)
const globalState: { lastTooltipHideTS: number; openTooltipsCount: number } = {
  lastTooltipHideTS: null,
  openTooltipsCount: 0
};

export default class Tooltip extends PureComponent<TooltipProps> {
  wasShown: boolean;
  fallbackId: string;
  /* eslint-disable react/default-props-match-prop-types -- props inherited from DialogProps via Omit<> */
  static defaultProps = {
    moveBy: { main: 4, secondary: 0 },
    theme: "dark",
    position: "top",
    hideDelay: 100,
    showDelay: 300,
    disableDialogSlide: true,
    animationType: "expand",
    withoutDialog: false,
    tip: true,
    hideWhenReferenceHidden: false,
    showTrigger: "mouseenter",
    hideTrigger: "mouseleave",
    showOnDialogEnter: true,
    referenceWrapperClassName: "",
    addKeyboardHideShowTriggersByDefault: true,
    open: false
  };
  /* eslint-enable react/default-props-match-prop-types */
  constructor(props: TooltipProps) {
    super(props);
    this.renderTooltipContent = this.renderTooltipContent.bind(this);
    this.getShowDelay = this.getShowDelay.bind(this);
    this.onTooltipShow = this.onTooltipShow.bind(this);
    this.onTooltipHide = this.onTooltipHide.bind(this);

    this.wasShown = false;
    this.fallbackId = `vibe-tooltip-${++tooltipIdCounter}`;
  }

  getTooltipId() {
    return this.props.id || this.fallbackId;
  }

  getContentValue() {
    const { content } = this.props;
    if (!content) {
      // don't render empty tooltip
      return null;
    }
    if (isFunction(content)) {
      return content();
    }
    if (isValidElement(content)) {
      return content;
    }
    if (typeof content === "string" && content) {
      return content;
    }
    if (Array.isArray(content) && content.length > 0) {
      // allow array of elements
      return content;
    }
    return null;
  }

  renderTooltipContent() {
    const { theme, className, style, maxWidth, title, image, icon, dir, hasAccessibleDescription } = this.props;
    const contentValue = this.getContentValue();

    if (!contentValue) {
      return null;
    }

    return (
      <div
        id={hasAccessibleDescription ? this.getTooltipId() : undefined}
        role={hasAccessibleDescription ? "tooltip" : undefined}
        style={maxWidth ? ({ ...style, "--tooltip-max-width": `${maxWidth}px` } as CSSProperties) : style}
        className={cx(styles.tooltip, getStyle(styles, camelCase(theme)), className)}
        dir={dir}
      >
        {image && <img className={styles.image} src={image} alt="" />}
        <div className={cx(styles.content)}>
          {title && (
            <Flex gap="xs">
              {icon && <Icon size="20" icon={icon} />}
              <div className={styles.title}>{title}</div>
            </Flex>
          )}
          {contentValue}
        </div>
      </div>
    );
  }

  onTooltipShow() {
    if (!this.wasShown) {
      const { onTooltipShow } = this.props;
      globalState.openTooltipsCount++;
      this.wasShown = true;
      onTooltipShow && onTooltipShow();
    }
  }

  onTooltipHide() {
    if (this.wasShown) {
      const { onTooltipHide } = this.props;
      globalState.lastTooltipHideTS = Date.now();
      globalState.openTooltipsCount--;
      this.wasShown = false;
      onTooltipHide && onTooltipHide();
    }
  }

  getTimeSinceLastTooltip() {
    if (globalState.openTooltipsCount > 0) {
      return 0;
    }
    return globalState.lastTooltipHideTS ? Date.now() - globalState.lastTooltipHideTS : Infinity;
  }

  getShowDelay() {
    const { showDelay, immediateShowDelay } = this.props;
    const timeSinceLastTooltip = this.getTimeSinceLastTooltip();
    if ((immediateShowDelay === 0 || immediateShowDelay) && timeSinceLastTooltip < IMMEDIATE_SHOW_THRESHOLD_MS) {
      // showing the tooltip immediately (without animation)
      return {
        showDelay: immediateShowDelay,
        preventAnimation: true
      };
    }
    return {
      showDelay,
      preventAnimation: false
    };
  }

  render() {
    const {
      withoutDialog,
      children,
      forceRenderWithoutChildren,
      theme,
      tip,
      arrowClassName,
      id,
      "data-testid": dataTestId,
      position,
      title,
      hasAccessibleDescription,
      "aria-describedby": ariaDescribedBy
    } = this.props;

    if (!children && !forceRenderWithoutChildren) {
      return null;
    }

    if (withoutDialog) {
      return this.renderTooltipContent();
    }

    if (!this.props.content) {
      return <>{children}</>;
    }

    const descriptionId = `${this.getTooltipId()}-description`;
    const description = hasAccessibleDescription ? this.getContentValue() : null;

    const content = this.renderTooltipContent;
    const dialogProps = {
      ...this.props,
      position: position,
      "data-testid": dataTestId || getTestId(ComponentDefaultTestId.TOOLTIP, id),
      tooltip: tip,
      content,
      tooltipClassName: cx(styles.arrow, getStyle(styles, theme), arrowClassName),
      onDialogDidHide: this.onTooltipHide,
      onDialogDidShow: this.onTooltipShow,
      getDynamicShowDelay: this.getShowDelay,
      ...(description && {
        "aria-describedby": ariaDescribedBy ? `${ariaDescribedBy} ${descriptionId}` : descriptionId
      })
    };
    return (
      <>
        <Dialog {...dialogProps} animationType="expand">
          {children}
        </Dialog>
        {description && (
          <span id={descriptionId} className={styles.hiddenDescription}>
            {title ? `${title} ` : null}
            {description}
          </span>
        )}
      </>
    );
  }
}
