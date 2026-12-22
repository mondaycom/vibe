import cx from "classnames";
import React, { type FC, type ForwardedRef, forwardRef } from "react";
import { Icon } from "@vibe/icon";
import { type VibeComponentProps } from "@vibe/shared";
import styles from "./FieldLabel.module.scss";

export interface FieldLabelProps extends VibeComponentProps {
  /**
   * The icon displayed next to the label.
   */
  icon?: string | React.FunctionComponent | null;
  /**
   * The text content of the label.
   */
  labelText?: string;
  /**
   * The ID of the associated input element.
   */
  labelFor?: string;
  /**
   * Class name applied to the icon.
   */
  iconClassName?: string;
  /**
   * Class name applied to the label text.
   */
  labelClassName?: string;
  /**
   * If true, displays an asterisk to indicate a required field.
   */
  required?: boolean;
  /**
   * The HTML for attribute of the associated input element.
   */
  htmlFor?: string;
}

const FieldLabel: FC<FieldLabelProps> = forwardRef(
  (
    {
      className,
      icon = "",
      labelText = "",
      labelFor = "",
      iconClassName = "",
      labelClassName = "",
      required = false,
      id = "",
      htmlFor = ""
    },
    ref: ForwardedRef<HTMLLabelElement>
  ) => {
    if (!labelText) {
      return null;
    }

    return (
      <section className={cx(styles.labelComponentWrapper, className)}>
        <Icon
          icon={icon}
          className={cx(styles.labelComponentIcon, iconClassName)}
          id={labelFor || undefined}
          type="font"
        />
        <label
          id={id || undefined}
          htmlFor={labelFor || htmlFor || undefined}
          ref={ref}
          className={cx(styles.labelComponentText, labelClassName)}
        >
          {labelText}
          {required && <span className={styles.required}> *</span>}
        </label>
      </section>
    );
  }
);

export default FieldLabel;
