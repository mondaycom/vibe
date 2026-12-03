import React, { createContext, useContext } from "react";
import { format } from "date-fns";
import {
  type DayContentProps as DatePickerDayContentProps,
  DayContent as DatePickerDayContent,
  useDayPicker
} from "react-day-picker";
import styles from "./DatePicker.module.scss";

const AccessibleCalendarSemanticsContext = createContext(false);

export const AccessibleCalendarSemanticsProvider = AccessibleCalendarSemanticsContext.Provider;

export const useHasAccessibleCalendarSemantics = () => useContext(AccessibleCalendarSemanticsContext);

export interface MonthCaptionProps {
  /** The id react-day-picker generated for the caption, and pointed the grid's `aria-labelledby` at. */
  id?: string;
  displayMonth: Date;
}

/**
 * Announces the displayed month in a live region and gives the calendar grid its accessible name.
 * react-day-picker renders this in its own caption chain, but Vibe replaces the caption with
 * `DatePickerHeader`, so without this the announcement is lost and the grid's `aria-labelledby`
 * points at an id that is never rendered.
 */
export const MonthCaption = ({ id, displayMonth }: MonthCaptionProps) => {
  const hasAccessibleCalendarSemantics = useHasAccessibleCalendarSemantics();
  const { locale } = useDayPicker();

  if (!hasAccessibleCalendarSemantics) return null;

  return (
    <span id={id} aria-live="polite" className={styles.calendarA11yLabel}>
      {format(displayMonth, "MMMM yyyy", { locale })}
    </span>
  );
};

/**
 * Renders the visible day number, and — when opted in — a complete localized date that becomes the
 * day cell's accessible name. The day button's name is computed from its content, so this is the only
 * place a Vibe override can reach it: react-day-picker 8 builds the button's props itself and never
 * applies its own `labelDay`.
 */
export const DayLabel = (dayContentProps: DatePickerDayContentProps) => {
  const hasAccessibleCalendarSemantics = useHasAccessibleCalendarSemantics();
  const { locale } = useDayPicker();

  if (!hasAccessibleCalendarSemantics) return <DatePickerDayContent {...dayContentProps} />;

  return (
    <>
      <span aria-hidden="true">
        <DatePickerDayContent {...dayContentProps} />
      </span>
      <span className={styles.calendarA11yLabel}>{format(dayContentProps.date, "PPPP", { locale })}</span>
    </>
  );
};
