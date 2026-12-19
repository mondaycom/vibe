import React, { forwardRef, useCallback, useEffect, useMemo, useRef } from "react";
import cx from "classnames";
import { isNil, noop as NOOP } from "es-toolkit";
import { Icon } from "@vibe/icon";
import { Check, Remove } from "@vibe/icons";
import { useSupportFirefoxLabelClick } from "./hooks/useSupportFirefoxLabelClick";
import { useMergeRef, type VibeComponentProps, getTestId, ComponentDefaultTestId, ComponentVibeId } from "@vibe/shared";
import { Text } from "@vibe/typography";
import styles from "./Checkbox.module.scss";

export interface CheckBoxProps extends VibeComponentProps {
  /**
   * Class name applied to the checkbox element.
   */
  checkboxClassName?: string;
  /**
   * Class name applied to the label element.
   */
  labelClassName?: string;
  /**
   * The label of the checkbox for accessibility.
   */
  "aria-label"?: string;
  /**
   * The content displayed next to the checkbox.
   */
  label?: React.ReactNode | Array<React.ReactNode>;
  /**
   * The ID of an element describing the checkbox.
   */
  "aria-labelledby"?: string;
  /**
   * Callback fired when the checkbox value changes.
   */
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  /**
   * If true, controls the checked state of the checkbox.
   */
  checked?: boolean;
  /**
   * If true, displays an indeterminate state.
   */
  indeterminate?: boolean;
  /**
   * If true, the checkbox automatically receives focus.
   */
  autoFocus?: boolean;
  /**
   * If true, the checkbox is disabled.
   */
  disabled?: boolean;
  /**
   * The initial checked state of the checkbox.
   */
  defaultChecked?: boolean;
  /**
   * The value submitted with the form when checked.
   */
  value?: string;
  /**
   * The name of the checkbox, used for form submission.
   */
  name?: string;
  /**
   * The tab order of the checkbox.
   */
  tabIndex?: number;
  /**
   * If true, uses separate labels with htmlFor/id association instead of wrapping the input.
   * If using this the id prop is required for it to function correctly.
   */
  separateLabel?: boolean;
  /**
   * The element that receives keyboard focus.
   * - "label" (default): the label is the Tab stop and Space toggles the input via script.
   * - "input": the native checkbox input is the Tab stop and toggles natively, so assistive
   *   technologies focus an element with the checkbox role and announce its state once.
   */
  focusTarget?: CheckboxFocusTarget;
}

export type CheckboxFocusTarget = "label" | "input";

const Checkbox = forwardRef(
  (
    {
      className,
      checkboxClassName,
      labelClassName,
      "aria-label": ariaLabel,
      label,
      "aria-labelledby": ariaLabelledBy,
      onChange = NOOP,
      checked,
      autoFocus,
      indeterminate = false,
      disabled = false,
      defaultChecked,
      tabIndex,
      value = "",
      name = "",
      id,
      separateLabel = false,
      focusTarget = "label",
      "data-testid": dataTestId
    }: CheckBoxProps,
    ref: React.ForwardedRef<HTMLInputElement>
  ) => {
    const inputRef = useRef<HTMLInputElement>(null);
    const mergedInputRef = useMergeRef(ref, inputRef);

    const onMouseUpCallback = useCallback((e: React.MouseEvent<HTMLElement>) => {
      const target = e.currentTarget;
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          target.blur();
        });
      });
    }, []);

    let overrideDefaultChecked = defaultChecked;

    // If component did not receive default checked and checked props, choose default checked as
    // default behavior (handle isChecked logic inside input) and set default value
    if (isNil(overrideDefaultChecked) && isNil(checked)) {
      overrideDefaultChecked = false;
    }

    useEffect(() => {
      if (inputRef.current) {
        inputRef.current.indeterminate = indeterminate;
      }
    }, [inputRef, indeterminate]);

    const { onClickCapture: onClickCaptureLabel } = useSupportFirefoxLabelClick({ inputRef });

    const finalAriaLabel = useMemo(() => {
      if (ariaLabel) return ariaLabel;
      if (typeof label === "string") return label;
      return "";
    }, [ariaLabel, label]);

    const onKeyDownCallback = useCallback(
      (e: React.KeyboardEvent) => {
        if (e.key === " ") {
          e.preventDefault();
          inputRef.current?.click();
        }
      },
      [inputRef]
    );

    const isInputFocusTarget = focusTarget === "input";
    const focusTargetTabIndex = disabled ? undefined : tabIndex ?? 0;
    // Explicit tabIndex keeps the input in Safari's Tab order, which skips checkboxes by default
    const inputTabIndex = isInputFocusTarget ? focusTargetTabIndex : -1;
    const wrapperTabIndex = isInputFocusTarget ? undefined : focusTargetTabIndex;
    const wrapperOnKeyDown = isInputFocusTarget ? undefined : onKeyDownCallback;

    if (separateLabel) {
      return (
        <div
          className={cx(styles.wrapper, className)}
          data-testid={dataTestId || getTestId(ComponentDefaultTestId.CHECKBOX, id)}
          data-vibe={ComponentVibeId.CHECKBOX}
        >
          <input
            ref={mergedInputRef}
            id={id}
            className={styles.input}
            value={value}
            name={name}
            type="checkbox"
            autoFocus={autoFocus}
            onChange={onChange}
            defaultChecked={overrideDefaultChecked}
            disabled={disabled}
            aria-label={finalAriaLabel}
            aria-labelledby={ariaLabelledBy}
            checked={checked}
            tabIndex={inputTabIndex}
          />
          {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions */}
          <label
            htmlFor={id}
            className={cx(styles.checkbox, checkboxClassName)}
            data-testid={getTestId(ComponentDefaultTestId.CHECKBOX_CHECKBOX, id)}
            tabIndex={wrapperTabIndex}
            onMouseUp={onMouseUpCallback}
            onKeyDown={wrapperOnKeyDown}
            onClickCapture={onClickCaptureLabel}
          >
            <Icon
              className={styles.icon}
              type="svg"
              icon={indeterminate ? Remove : Check}
              ignoreFocusStyle
              aria-hidden={true}
              size="16"
            />
          </label>
          {label === false ? null : (
            // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
            <label
              htmlFor={id}
              className={cx(styles.label, labelClassName)}
              data-testid={getTestId(ComponentDefaultTestId.CHECKBOX_LABEL, id)}
              onMouseUp={onMouseUpCallback}
              onClickCapture={onClickCaptureLabel}
            >
              <Text element="span" type="text2">
                {label}
              </Text>
            </label>
          )}
        </div>
      );
    }

    return (
      // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
      <label
        className={cx(styles.wrapper, className)}
        tabIndex={wrapperTabIndex}
        onMouseUp={onMouseUpCallback}
        onKeyDown={wrapperOnKeyDown}
        data-testid={dataTestId || getTestId(ComponentDefaultTestId.CHECKBOX, id)}
        htmlFor={id}
        onClickCapture={onClickCaptureLabel}
        data-vibe={ComponentVibeId.CHECKBOX}
      >
        <input
          ref={mergedInputRef}
          id={id}
          className={styles.input}
          value={value}
          name={name}
          type="checkbox"
          autoFocus={autoFocus}
          onChange={onChange}
          defaultChecked={overrideDefaultChecked}
          disabled={disabled}
          aria-label={finalAriaLabel}
          aria-labelledby={ariaLabelledBy}
          checked={checked}
          tabIndex={inputTabIndex}
        />
        <div
          className={cx(styles.checkbox, checkboxClassName)}
          data-testid={getTestId(ComponentDefaultTestId.CHECKBOX_CHECKBOX, id)}
        >
          <Icon
            className={styles.icon}
            type="svg"
            icon={indeterminate ? Remove : Check}
            ignoreFocusStyle
            aria-hidden={true}
            size="16"
          />
        </div>
        {label === false ? null : (
          <Text
            element="span"
            type="text2"
            className={cx(styles.label, labelClassName)}
            data-testid={getTestId(ComponentDefaultTestId.CHECKBOX_LABEL, id)}
          >
            {label}
          </Text>
        )}
      </label>
    );
  }
);

export default Checkbox;
