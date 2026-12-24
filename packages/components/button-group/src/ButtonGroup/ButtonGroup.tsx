import React, { forwardRef, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { camelCase } from "es-toolkit";
import cx from "classnames";
import {
  getStyle,
  useMergeRef,
  type VibeComponentProps,
  type MoveBy,
  getTestId,
  ComponentDefaultTestId,
  ComponentVibeId,
  useKeyEvent
} from "@vibe/shared";
import { usePrevious } from "@vibe/hooks";

import { type SubIcon } from "@vibe/icon";
import { type ButtonValue } from "./ButtonGroupConstants";
import { ButtonWrapper } from "./ButtonWrapper";
import { type ButtonType, type ButtonSize } from "@vibe/button";
import styles from "./ButtonGroup.module.scss";
import { type TooltipPositions } from "@vibe/tooltip";

const NAVIGATION_KEYS = ["ArrowRight", "ArrowLeft", "Home", "End"];

type ButtonGroupOption = {
  icon?: SubIcon;
  leftIcon?: SubIcon;
  "aria-label"?: string;
  subText?: string;
  value: ButtonValue;
  text: string;
  disabled?: boolean;
  tooltipContent?: string;
};

export interface ButtonGroupProps extends VibeComponentProps {
  /**
   * The list of button options.
   */
  options: Array<ButtonGroupOption>;
  /**
   * The currently selected button value.
   */
  value?: ButtonValue;
  /**
   * Callback fired when a button is selected.
   */
  onSelect?: (value: ButtonValue, name: string) => void;
  /**
   * The size of the buttons.
   */
  size?: ButtonSize;
  /**
   * The style variant of the buttons.
   */
  kind?: Extract<ButtonType, "secondary" | "tertiary">;
  /**
   * The name of the button group.
   */
  name?: string;
  /**
   * If true, disables all buttons in the group.
   */
  disabled?: boolean;
  /**
   * The label of the button group for accessibility.
   */
  groupAriaLabel?: string;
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
   * The content inside the button group.
   */
  children?: React.ReactNode;
  /**
   * If true, makes the button group take the full width of its container.
   */
  fullWidth?: boolean;
  /**
   * If true, removes focus from the button after clicking.
   */
  blurOnMouseUp?: boolean;
  /**
   * How keyboard users move between the options. The selected option always reports its state through `aria-pressed`.
   * - `"none"` (default): every option is a separate tab stop.
   * - `"toggleGroup"`: the group becomes a single tab stop with Arrow/Home/End navigation between options,
   *   matching the toggle button group pattern.
   */
  selectionPattern?: "none" | "toggleGroup";
}

const ButtonGroup = forwardRef(
  (
    {
      className,
      options,
      name = "",
      disabled = false,
      value = "",
      onSelect,
      size = "small",
      kind = "secondary",
      groupAriaLabel,
      tooltipPosition,
      tooltipHideDelay,
      tooltipShowDelay,
      tooltipContainerSelector,
      tooltipMoveBy,
      blurOnMouseUp = true,
      id,
      "data-testid": dataTestId,
      fullWidth = false,
      selectionPattern = "none"
    }: ButtonGroupProps,
    ref: React.ForwardedRef<HTMLDivElement>
  ) => {
    const inputRef = useRef();
    const mergedRef = useMergeRef(ref, inputRef);

    const [valueState, setValueState] = useState(value);
    const prevValue = usePrevious(value);

    const onClick = useCallback(
      (option: ButtonGroupOption) => {
        const isDisabled = disabled || option.disabled;
        if (!isDisabled) {
          setValueState(option.value);
          if (onSelect) {
            onSelect(option.value, name);
          }
        }
      },
      [onSelect, disabled, name]
    );

    const isOptionActive = (option?: ButtonGroupOption) => option?.value === valueState;

    const selectedOption = useMemo(() => {
      return options.find(option => isOptionActive(option));
    }, [options, valueState]);

    const isToggleGroup = selectionPattern === "toggleGroup";
    const optionRefs = useRef<Record<number, HTMLButtonElement | null>>({});
    // Only attached when opted in, so no keyboard listener is registered in the default pattern.
    const keyboardNavRef = useRef<HTMLDivElement>(null);
    const [focusedIndex, setFocusedIndex] = useState<number>(-1);

    const isOptionDisabled = useCallback((option?: ButtonGroupOption) => disabled || !!option?.disabled, [disabled]);

    // The single tab stop of the group: the option the user last focused, otherwise the selected one,
    // otherwise the first enabled option.
    const tabStopIndex = useMemo(() => {
      const isEnabled = (index: number) => index > -1 && index < options.length && !isOptionDisabled(options[index]);
      if (isEnabled(focusedIndex)) return focusedIndex;
      const selectedIndex = options.findIndex(option => option.value === valueState);
      if (isEnabled(selectedIndex)) return selectedIndex;
      return options.findIndex(option => !isOptionDisabled(option));
    }, [focusedIndex, options, valueState, isOptionDisabled]);

    const findEnabledIndex = useCallback(
      (from: number, step: number) => {
        const count = options.length;
        for (let offset = 1; offset <= count; offset++) {
          const index = (((from + step * offset) % count) + count) % count;
          if (!isOptionDisabled(options[index])) return index;
        }
        return -1;
      },
      [options, isOptionDisabled]
    );

    const onNavigationKey = useCallback(
      (event: KeyboardEvent | React.KeyboardEvent) => {
        let nextIndex: number;
        switch (event.key) {
          case "ArrowRight":
            nextIndex = findEnabledIndex(tabStopIndex, 1);
            break;
          case "ArrowLeft":
            nextIndex = findEnabledIndex(tabStopIndex, -1);
            break;
          case "Home":
            nextIndex = findEnabledIndex(-1, 1);
            break;
          case "End":
            nextIndex = findEnabledIndex(0, -1);
            break;
          default:
            return;
        }

        if (nextIndex === -1) return;
        setFocusedIndex(nextIndex);
        optionRefs.current[nextIndex]?.focus();
      },
      [findEnabledIndex, tabStopIndex]
    );

    useKeyEvent({
      keys: NAVIGATION_KEYS,
      callback: onNavigationKey,
      ref: keyboardNavRef,
      preventDefault: true
    });

    const Buttons = useMemo(() => {
      return options.map((option, index) => {
        const isSelected = isOptionActive(option);
        const isFirst = index === 0;
        const isLast = index === options.length - 1;
        const isNextOptionActive = isOptionActive(options[index + 1]);

        return (
          <ButtonWrapper
            key={option.value}
            size={size}
            onClick={() => onClick(option)}
            rightIcon={option.icon}
            leftIcon={option.leftIcon}
            active={isSelected}
            rightFlat={index !== options.length - 1}
            leftFlat={index !== 0}
            kind="tertiary"
            preventClickAnimation
            aria-label={option["aria-label"]}
            aria-pressed={isSelected}
            tabIndex={isToggleGroup ? (index === tabStopIndex ? 0 : -1) : undefined}
            onFocus={isToggleGroup ? () => setFocusedIndex(index) : undefined}
            ref={
              isToggleGroup
                ? (element: HTMLButtonElement | null) => {
                    optionRefs.current[index] = element;
                  }
                : undefined
            }
            tooltipContent={option.tooltipContent}
            tooltipPosition={tooltipPosition}
            tooltipHideDelay={tooltipHideDelay}
            tooltipShowDelay={tooltipShowDelay}
            tooltipContainerSelector={tooltipContainerSelector}
            tooltipMoveBy={tooltipMoveBy}
            blurOnMouseUp={blurOnMouseUp}
            fullWidth={fullWidth}
            className={cx(styles.button, styles.optionText, {
              [styles.selected]: isSelected,
              [styles.disabled]: disabled,
              [styles.buttonDisabled]: option.disabled,
              [styles.fullWidth]: fullWidth,
              [styles.startBorder]: isFirst,
              [styles.endBorder]: isLast || !isNextOptionActive
            })}
            activeButtonClassName={styles.activeButton}
          >
            {option.text}
          </ButtonWrapper>
        );
      });
    }, [
      options,
      valueState,
      size,
      tooltipPosition,
      tooltipHideDelay,
      tooltipShowDelay,
      tooltipContainerSelector,
      tooltipMoveBy,
      blurOnMouseUp,
      disabled,
      fullWidth,
      onClick,
      isToggleGroup,
      tabStopIndex
    ]);

    // Effects
    useEffect(() => {
      // Update value if changed from props
      if (value !== prevValue && value !== valueState) {
        setValueState(value);
      }
    }, [value, prevValue, valueState, setValueState]);

    return (
      <div
        className={cx(styles.buttonGroup, className, getStyle(styles, camelCase("kind-" + kind)), {
          [styles.disabled]: disabled
        })}
        id={id}
        data-testid={dataTestId || getTestId(ComponentDefaultTestId.BUTTON_GROUP, id)}
        data-vibe={ComponentVibeId.BUTTON_GROUP}
        ref={mergedRef}
      >
        <div
          role="group"
          aria-label={groupAriaLabel}
          className={cx(styles.buttonsContainer, { [styles.fullWidth]: fullWidth })}
          aria-disabled={disabled}
          ref={isToggleGroup ? keyboardNavRef : undefined}
        >
          {Buttons}
        </div>
        {selectedOption && selectedOption.subText && (
          <div className={cx(styles.subTextContainer)}>{selectedOption.subText}</div>
        )}
      </div>
    );
  }
);

export default ButtonGroup;
