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
  /**
   * If true, the month navigation buttons are named "Previous month" / "Next month" instead of the bare "Previous" / "Next".
   * `prevButtonAriaLabel` / `nextButtonAriaLabel` still take precedence.
   * Off by default because queries that find the buttons by name (`getByRole("button", { name: "Next" })`) would stop matching.
   */
  hasDescriptiveNavigationLabels?: boolean;
  dayClassName?: string;
  selectedDayClassName?: string;
  dropdownsClassName?: string;
  intent?: Intent;
  dialogContainerSelector?: string;
  /**
   * If true, each day cell is named with its full localized date, including the weekday and year
   * (for example "Tuesday, March 17th, 1992"), instead of the bare day number.
   * Off by default because queries that find a day by its number (`getByRole("gridcell", { name: "17" })`) would stop matching.
   */
  hasFullDateDayLabels?: boolean;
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
