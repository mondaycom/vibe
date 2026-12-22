import React from "react";
import { type DayContentProps as DatePickerDayContentProps } from "react-day-picker";
import styles from "./DatePicker.module.scss";
import { DayLabel } from "./DatePickerA11y";

export const SingleDayContent = (dayContentProps: DatePickerDayContentProps) => (
  <div className={styles.datePickerDayContent}>
    <DayLabel {...dayContentProps} />
  </div>
);
