import { vi, afterEach, describe, it, expect } from "vitest";
import React from "react";
import { render, cleanup, screen, fireEvent, waitFor } from "@testing-library/react";
import { ja } from "date-fns/locale";
import DatePicker from "../DatePicker";

const renderDatePicker = props => {
  return render(<DatePicker {...props} />);
};

describe("DatePicker tests", () => {
  afterEach(() => {
    cleanup();
  });

  describe("snapshot tests", () => {
    it("renders correctly", () => {
      const { container } = renderDatePicker({ date: new Date(1992, 2, 17) });
      expect(container).toMatchSnapshot();
    });
  });

  it("should render correctly with date - 3/17/92", () => {
    renderDatePicker({ date: new Date(1992, 2, 17) });

    const selectedDay = screen.getByRole("gridcell", { name: "17" });
    expect(selectedDay).toHaveAttribute("aria-selected", "true");

    // Check that Mar is displayed in the month selector (abbreviated form)
    expect(screen.getByText("Mar")).toBeInTheDocument();

    // Check that 1992 is displayed in the year selector
    expect(screen.getByText("1992")).toBeInTheDocument();
  });

  it("should show date", () => {
    const date = new Date(1992, 2, 17);
    renderDatePicker({ date });

    // Check that day 17 is selected
    const selectedDay = screen.getByRole("gridcell", { name: "17" });
    expect(selectedDay).toHaveAttribute("aria-selected", "true");

    // Check that Mar and 1992 are displayed
    expect(screen.getByText("Mar")).toBeInTheDocument();
    expect(screen.getByText("1992")).toBeInTheDocument();
  });

  it("should change day of date", () => {
    const date = new Date(1992, 2, 17);
    const onDateChange = vi.fn();
    renderDatePicker({ date, onDateChange });

    // Click on day 20
    const day20 = screen.getByRole("gridcell", { name: "20" });
    fireEvent.click(day20);

    // Verify callback was called with the new date
    expect(onDateChange).toHaveBeenCalledWith(new Date(1992, 2, 20));
  });

  it("should open months picker and change displayed month", async () => {
    const date = new Date(1992, 2, 17);
    renderDatePicker({ date });

    // Click on the month combobox to open dropdown
    const monthCombobox = screen.getByRole("combobox", { name: "Month" });
    fireEvent.click(monthCombobox);

    // Wait for dropdown to open and click on April
    await waitFor(() => {
      expect(screen.getByRole("option", { name: "Apr" })).toBeInTheDocument();
    });

    const aprilOption = screen.getByRole("option", { name: "Apr" });
    fireEvent.click(aprilOption);

    // Verify the month changed to Apr (abbreviated) and year stayed the same
    await waitFor(() => {
      expect(screen.getByText("Apr")).toBeInTheDocument();
      expect(screen.getByText("1992")).toBeInTheDocument();
    });
  });

  it("should open years picker and change displayed year", async () => {
    const date = new Date(1992, 2, 17);
    renderDatePicker({ date });

    // Click on the year combobox to open dropdown
    const yearCombobox = screen.getByRole("combobox", { name: "Year" });
    fireEvent.click(yearCombobox);

    // Wait for dropdown to open and click on 1993
    await waitFor(() => {
      expect(screen.getByRole("option", { name: "1993" })).toBeInTheDocument();
    });

    const year1993Option = screen.getByRole("option", { name: "1993" });
    fireEvent.click(year1993Option);

    // Verify the year changed to 1993 and month stayed the same (Mar)
    await waitFor(() => {
      expect(screen.getByText("1993")).toBeInTheDocument();
      expect(screen.getByText("Mar")).toBeInTheDocument();
    });
  });

  it("should support disabled days", () => {
    const date = new Date(1992, 2, 17);
    renderDatePicker({ date, isDateDisabled: d => d.getDate() === 18 });

    // Verify day 18 is disabled
    const day18 = screen.getByRole("gridcell", { name: "18" });
    expect(day18).toHaveAttribute("disabled");
    expect(day18).toHaveClass("datePickerDayDisabled");

    // Try to click on day 18 (should not work)
    fireEvent.click(day18);

    // Verify day 17 is still selected
    const selectedDay = screen.getByRole("gridcell", { name: "17" });
    expect(selectedDay).toHaveAttribute("aria-selected", "true");
  });

  it("should support locale", () => {
    const date = new Date(1992, 2, 17);
    renderDatePicker({ date, locale: ja });

    // Check that the month is displayed in Japanese
    expect(screen.getByText("3月")).toBeInTheDocument();
  });

  it("should keep a day of the newly displayed month reachable by Tab after month navigation", () => {
    renderDatePicker({ date: new Date(1992, 2, 17) });

    fireEvent.click(screen.getByRole("button", { name: "Next" }));

    const tabbableDays = screen.getAllByRole("gridcell").filter(day => day.getAttribute("tabindex") === "0");
    expect(tabbableDays).toHaveLength(1);
    expect(tabbableDays[0]).toHaveAccessibleName("1");
  });

  describe("hasAccessibleCalendarSemantics", () => {
    it("should not change the day cell names, the grid name or announce the month by default", () => {
      const { container } = renderDatePicker({ date: new Date(1992, 2, 17) });

      expect(screen.getByRole("gridcell", { name: "17" })).toBeInTheDocument();
      expect(container.querySelector("[aria-live]")).toBeNull();
      expect(screen.getByRole("grid")).not.toHaveAccessibleName();
    });

    it("should announce the displayed month and four-digit year when opted in", () => {
      const { container } = renderDatePicker({ date: new Date(1992, 2, 17), hasAccessibleCalendarSemantics: true });

      const liveRegion = container.querySelector("[aria-live]");
      expect(liveRegion).toHaveAttribute("aria-live", "polite");
      expect(liveRegion).toHaveTextContent("March 1992");
    });

    it("should update the announced month when the displayed month changes", () => {
      const { container } = renderDatePicker({ date: new Date(1992, 2, 17), hasAccessibleCalendarSemantics: true });

      fireEvent.click(screen.getByRole("button", { name: "Next" }));

      expect(container.querySelector("[aria-live]")).toHaveTextContent("April 1992");
    });

    it("should name the calendar grid after the displayed month and year when opted in", () => {
      renderDatePicker({ date: new Date(1992, 2, 17), hasAccessibleCalendarSemantics: true });

      expect(screen.getByRole("grid")).toHaveAccessibleName("March 1992");
    });

    it("should name each day cell with its complete date including the weekday when opted in", () => {
      renderDatePicker({ date: new Date(1992, 2, 17), hasAccessibleCalendarSemantics: true });

      const selectedDay = screen.getByRole("gridcell", { name: "Tuesday, March 17th, 1992" });
      expect(selectedDay).toHaveAttribute("aria-selected", "true");
      // the day number stays visible, it is only hidden from assistive technologies
      expect(selectedDay).toHaveTextContent("17");
    });

    it("should localize the announced month and the day cell names when opted in", () => {
      renderDatePicker({ date: new Date(1992, 2, 17), locale: ja, hasAccessibleCalendarSemantics: true });

      expect(screen.getByRole("grid")).toHaveAccessibleName("3月 1992");
      expect(screen.getByRole("gridcell", { name: "1992年3月17日火曜日" })).toBeInTheDocument();
    });

    it("should keep working in range mode when opted in", () => {
      renderDatePicker({
        mode: "range",
        date: new Date(1992, 2, 17),
        endDate: new Date(1992, 2, 19),
        hasAccessibleCalendarSemantics: true
      });

      expect(screen.getByRole("grid")).toHaveAccessibleName("March 1992");
      expect(screen.getByRole("gridcell", { name: "Thursday, March 19th, 1992" })).toHaveAttribute(
        "aria-selected",
        "true"
      );
    });
  });
});
