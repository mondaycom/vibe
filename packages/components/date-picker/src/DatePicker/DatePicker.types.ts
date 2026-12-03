import type { VibeComponentProps } from "@vibe/shared";
import type { Intent } from "./utils";

interface DatePickerBaseProps extends VibeComponentProps {
  mode?: "single" | "range";
  date: Date | undefined;
  endDate?: Date | undefined;
  firstDayOfWeek?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  showWeekNumber?: boolean;
  isDateDisabled?: (date: Date) => boolean;
  locale?: Locale;
  monthSelectionAriaLabel?: string;
  yearSelectionAriaLabel?: string;
  nextButtonAriaLabel?: string;
  prevButtonAriaLabel?: string;
  dayClassName?: string;
  selectedDayClassName?: string;
  dropdownsClassName?: string;
  intent?: Intent;
  dialogContainerSelector?: string;
  /**
   * Restores the calendar accessibility wiring that Vibe's `react-day-picker` overrides drop:
   * the displayed month and four-digit year are announced in a live region, the calendar grid is
   * named after them, and every day cell is named with its complete localized date including the
   * weekday — instead of the bare day number.
   *
   * Opt-in because it changes what screen readers announce and what each day cell is named, which
   * existing consumers may rely on.
   */
  hasAccessibleCalendarSemantics?: boolean;
}

interface DatePickerSingleProps extends DatePickerBaseProps {
  mode?: "single";
  onDateChange: (date: Date | undefined) => void;
}

export type DatePickerRange = {
  date: Date | undefined;
  endDate: Date | undefined;
};

interface DatePickerRangeProps extends DatePickerBaseProps {
  mode: "range";
  onDateChange: (range: DatePickerRange) => void;
}

export type DatePickerProps = DatePickerSingleProps | DatePickerRangeProps;
