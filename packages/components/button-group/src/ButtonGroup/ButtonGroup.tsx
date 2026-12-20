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
  useKeyEvent,
  keyCodes
} from "@vibe/shared";
import { usePrevious } from "@vibe/hooks";

import { type SubIcon } from "@vibe/icon";
import { type ButtonValue } from "./ButtonGroupConstants";
import { ButtonWrapper } from "./ButtonWrapper";
import { type ButtonType, type ButtonSize } from "@vibe/button";
import styles from "./ButtonGroup.module.scss";
import { type TooltipPositions } from "@vibe/tooltip";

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

export type ButtonGroupSelectionPattern = "none" | "toggleGroup";

const NAVIGATION_KEYS = [keyCodes.LEFT_ARROW, keyCodes.RIGHT_ARROW, keyCodes.HOME, keyCodes.END];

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
   * Opt-in accessibility pattern for groups of mutually exclusive options.
   * "toggleGroup" exposes the selected option with `aria-pressed`, makes the group a single tab stop
   * and enables Arrow/Home/End keyboard navigation between options. "none" keeps the legacy behavior.
   */
  selectionPattern?: ButtonGroupSelectionPattern;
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
      selectionPattern = "none",
      id,
      "data-testid": dataTestId,
      fullWidth = false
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

    const isToggleGroup = selectionPattern === "toggleGroup";
    const buttonsContainerRef = useRef<HTMLDivElement>(null);

    const isOptionActive = (option?: ButtonGroupOption) => option?.value === valueState;

    const selectedOption = useMemo(() => {
      return options.find(option => isOptionActive(option));
    }, [options, valueState]);

    // Roving tabindex: the selected option (or the first enabled one when nothing is selected) is the single tab stop
    const getTabStopIndex = () => {
      if (!isToggleGroup) return -1;
      const selectedIndex = options.findIndex(option => isOptionActive(option) && !option.disabled);
      return selectedIndex !== -1 ? selectedIndex : options.findIndex(option => !option.disabled);
    };
    const tabStopIndex = getTabStopIndex();

    const onNavigationKey = useCallback(
      (event: KeyboardEvent | React.KeyboardEvent) => {
        const container = buttonsContainerRef.current;
        if (!container || disabled) return;
        const buttons = Array.from(container.querySelectorAll("button"));
        const enabledIndexes = options.map((option, index) => (option.disabled ? -1 : index)).filter(i => i !== -1);
        if (!enabledIndexes.length || buttons.length !== options.length) return;

        const focusedIndex = buttons.findIndex(button => button === document.activeElement);
        if (focusedIndex === -1) return;

        const position = enabledIndexes.indexOf(focusedIndex);
        let nextIndex: number;
        switch (event.key) {
          case keyCodes.HOME:
            nextIndex = enabledIndexes[0];
            break;
          case keyCodes.END:
            nextIndex = enabledIndexes[enabledIndexes.length - 1];
            break;
          default: {
            const step = event.key === keyCodes.RIGHT_ARROW ? 1 : -1;
            // when the focused option is disabled, start from the nearest enabled one
            const from = position === -1 ? (step === 1 ? -1 : 0) : position;
            nextIndex = enabledIndexes[(from + step + enabledIndexes.length) % enabledIndexes.length];
          }
        }
        buttons[nextIndex]?.focus();
      },
      [options, disabled]
    );

    useKeyEvent({
      keys: NAVIGATION_KEYS,
      callback: onNavigationKey,
      ref: isToggleGroup ? buttonsContainerRef : undefined,
      ignoreDocumentFallback: true,
      preventDefault: true,
      withoutAnyModifier: true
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
            aria-pressed={isToggleGroup ? isSelected : undefined}
            tabIndex={isToggleGroup ? (index === tabStopIndex ? 0 : -1) : undefined}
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
          ref={buttonsContainerRef}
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
