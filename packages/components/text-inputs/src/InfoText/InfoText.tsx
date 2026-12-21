import React, { forwardRef } from "react";
import cx from "classnames";
import { type InfoTextProps } from "./InfoText.types";
import { Text } from "@vibe/typography";
import { Icon } from "@vibe/icon";
import { Alert, Check } from "@vibe/icons";
import styles from "./InfoText.module.scss";

const InfoText = forwardRef(
  ({ id, text, error, success, disabled, readOnly }: InfoTextProps, ref: React.ForwardedRef<HTMLDivElement>) => {
    if (text == null || text === "") {
      return null;
    }

    const statusIcon = error ? Alert : success ? Check : null;

    return (
      <Text
        id={id}
        ref={ref}
        element="span"
        ellipsis={false}
        className={cx(styles.infoText, {
          [styles.error]: error,
          [styles.success]: success,
          [styles.disabled]: disabled,
          [styles.readOnly]: readOnly
        })}
        type="text2"
      >
        {statusIcon && (
          <Icon icon={statusIcon} className={styles.statusIcon} size={14} aria-hidden />
        )}
        {text}
      </Text>
    );
  }
);

export default InfoText;
