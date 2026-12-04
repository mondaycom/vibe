import React from "react";
import cx from "classnames";
import { FieldLabel } from "@vibe/text-inputs";
import { Text } from "@vibe/typography";
import styles from "./DropdownBase.module.scss";
import { getTestId, ComponentDefaultTestId, ComponentVibeId } from "@vibe/shared";
import { useDropdownContext } from "../../context/DropdownContext";
import { type BaseItemData } from "@vibe/base-list";
import { Tooltip } from "@vibe/tooltip";

interface DropdownBaseProps {
  dropdownRef: React.Ref<HTMLDivElement>;
  children: React.ReactNode;
  onKeyDownCapture?: React.KeyboardEventHandler<HTMLDivElement>;
  onMouseMoveCapture?: React.MouseEventHandler<HTMLDivElement>;
}

const DropdownBase = ({ dropdownRef, children, onKeyDownCapture, onMouseMoveCapture }: DropdownBaseProps) => {
  const {
    label,
    required,
    getLabelProps,
    className,
    id,
    "aria-label": ariaLabel,
    "data-testid": dataTestIdFromContext,
    disabled,
    readOnly,
    error,
    isFocused,
    isOpen,
    helperText,
    helperTextId,
    dir,
    tooltipProps,
    boxMode,
    borderless,
    lazyRootProps
  } = useDropdownContext<BaseItemData>();

  const coreDropdownElement = (
    <div
      ref={dropdownRef}
      className={cx(
        styles.wrapper,
        {
          [styles.disabled]: disabled,
          [styles.readOnly]: readOnly,
          [styles.error]: error,
          [styles.active]: isFocused || isOpen,
          [styles.boxMode]: boxMode,
          [styles.borderless]: borderless
        },
        className
      )}
      id={id}
      aria-label={ariaLabel}
      data-testid={dataTestIdFromContext || getTestId(ComponentDefaultTestId.DROPDOWN, id)}
      data-vibe={ComponentVibeId.DROPDOWN}
    >
      {children}
    </div>
  );

  return (
    <div
      dir={dir}
      className={styles.outerWrapper}
      onKeyDownCapture={onKeyDownCapture}
      onMouseMoveCapture={onMouseMoveCapture}
      {...lazyRootProps}
    >
      {label && <FieldLabel labelText={label} required={required} {...getLabelProps()} />}
      <Tooltip {...tooltipProps} content={tooltipProps?.content}>
        {coreDropdownElement}
      </Tooltip>
      {helperText && (
        <Text id={helperTextId} color={error ? "negative" : "secondary"} className={styles.helperText}>
          {helperText}
        </Text>
      )}
    </div>
  );
};

export default DropdownBase;
