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
  /**
   * Opts the month and year dropdowns into accessible names that include the displayed value, e.g.
   * "Month, March 2023" and "Year, 2023" instead of the bare "Month" / "Year". The names follow
   * navigation and are formatted with `locale`; `monthSelectionAriaLabel` / `yearSelectionAriaLabel` stay as the prefix.
   * The bare names hide the displayed month from screen readers, which fails WCAG 2.1 AA 4.1.2 (Name, Role, Value).
   * Defaults to `false` to keep the existing names.
   */
  hasDescriptiveSelectionLabels?: boolean;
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
