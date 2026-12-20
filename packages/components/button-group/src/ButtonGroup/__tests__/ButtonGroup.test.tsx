import { vi, beforeEach, describe, it, expect, type Mock } from "vitest";
import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import ButtonGroup from "../ButtonGroup";

describe("ButtonGroup tests", () => {
  const option = [
    { value: 1, text: "Alpha" },
    { value: 2, text: "Beta" },
    { value: 3, text: "Gamma" },
    { value: 4, text: "Delta" }
  ];
  let onSelectMock: Mock;
  let label: string;

  beforeEach(() => {
    onSelectMock = vi.fn();
    label = "label";
    render(<ButtonGroup options={option} onSelect={onSelectMock} groupAriaLabel={label} />);
  });

  it("should call the click callback when clicked", () => {
    fireEvent.click(screen.getByText("Delta"));
    expect(onSelectMock.mock.calls.length).toBe(1);
  });

  describe("a11y", () => {
    it("should add the label", () => {
      expect(screen.getByLabelText(label)).toBeTruthy();
    });
  });

  describe("snapshots", () => {
    const snapshotOptions = [
      { value: 1, text: "Alpha" },
      { value: 2, text: "Beta" },
      { value: 3, text: "Gamma" },
      { value: 4, text: "Delta" }
    ];

    it("should render ButtonGroup with full width", () => {
      const { container } = render(
        <ButtonGroup options={snapshotOptions} groupAriaLabel="Full width test" fullWidth={true} value={2} />
      );
      expect(container.firstChild).toMatchSnapshot();
    });

    it("should render ButtonGroup without tooltips", () => {
      const { container } = render(
        <ButtonGroup options={snapshotOptions} groupAriaLabel="No tooltips test" value={1} />
      );
      expect(container.firstChild).toMatchSnapshot();
    });

    it("should render ButtonGroup with tooltips on all options", () => {
      const optionsWithAllTooltips = [
        { value: 1, text: "Alpha", tooltipContent: "First option tooltip" },
        { value: 2, text: "Beta", tooltipContent: "Second option tooltip" },
        { value: 3, text: "Gamma", tooltipContent: "Third option tooltip" },
        { value: 4, text: "Delta", tooltipContent: "Fourth option tooltip" }
      ];

      const { container } = render(
        <ButtonGroup options={optionsWithAllTooltips} groupAriaLabel="All tooltips test" value={3} />
      );
      expect(container.firstChild).toMatchSnapshot();
    });

    it("should render ButtonGroup with tooltips on some options", () => {
      const optionsWithSomeTooltips = [
        { value: 1, text: "Alpha" },
        { value: 2, text: "Beta", tooltipContent: "Beta tooltip" },
        { value: 3, text: "Gamma" },
        { value: 4, text: "Delta", tooltipContent: "Delta tooltip" }
      ];

      const { container } = render(
        <ButtonGroup options={optionsWithSomeTooltips} groupAriaLabel="Some tooltips test" value={4} />
      );
      expect(container.firstChild).toMatchSnapshot();
    });
  });
});

describe("ButtonGroup selectionPattern", () => {
  const options = [
    { value: 1, text: "Alpha" },
    { value: 2, text: "Beta" },
    { value: 3, text: "Gamma", disabled: true },
    { value: 4, text: "Delta" }
  ];

  it("should not add aria-pressed or tabindex by default", () => {
    render(<ButtonGroup options={options} value={2} groupAriaLabel="Group" />);
    screen.getAllByRole("button").forEach(button => {
      expect(button.hasAttribute("aria-pressed")).toBe(false);
      expect(button.hasAttribute("tabindex")).toBe(false);
    });
  });

  it("should not render an empty aria-label when groupAriaLabel is omitted", () => {
    render(<ButtonGroup options={options} />);
    expect(screen.getByRole("group").hasAttribute("aria-label")).toBe(false);
  });

  it("should expose the selected option with aria-pressed when selectionPattern is toggleGroup", () => {
    render(<ButtonGroup options={options} value={2} selectionPattern="toggleGroup" groupAriaLabel="Group" />);
    expect(screen.getByText("Beta").closest("button")?.getAttribute("aria-pressed")).toBe("true");
    expect(screen.getByText("Alpha").closest("button")?.getAttribute("aria-pressed")).toBe("false");
  });

  it("should make the selected option the only tab stop", () => {
    render(<ButtonGroup options={options} value={2} selectionPattern="toggleGroup" groupAriaLabel="Group" />);
    const tabIndexes = screen.getAllByRole("button").map(button => button.getAttribute("tabindex"));
    expect(tabIndexes).toEqual(["-1", "0", "-1", "-1"]);
  });

  it("should fall back to the first enabled option as tab stop when nothing is selected", () => {
    render(<ButtonGroup options={options} selectionPattern="toggleGroup" groupAriaLabel="Group" />);
    const tabIndexes = screen.getAllByRole("button").map(button => button.getAttribute("tabindex"));
    expect(tabIndexes).toEqual(["0", "-1", "-1", "-1"]);
  });

  it("should move focus with arrow keys, wrapping and skipping disabled options", () => {
    render(<ButtonGroup options={options} value={2} selectionPattern="toggleGroup" groupAriaLabel="Group" />);
    const [alpha, beta, , delta] = screen.getAllByRole("button");
    beta.focus();
    fireEvent.keyDown(beta, { key: "ArrowRight" });
    expect(document.activeElement).toBe(delta);
    fireEvent.keyDown(delta, { key: "ArrowRight" });
    expect(document.activeElement).toBe(alpha);
    fireEvent.keyDown(alpha, { key: "ArrowLeft" });
    expect(document.activeElement).toBe(delta);
  });

  it("should move focus to the first and last enabled options with Home and End", () => {
    render(<ButtonGroup options={options} value={2} selectionPattern="toggleGroup" groupAriaLabel="Group" />);
    const [alpha, beta, , delta] = screen.getAllByRole("button");
    beta.focus();
    fireEvent.keyDown(beta, { key: "End" });
    expect(document.activeElement).toBe(delta);
    fireEvent.keyDown(delta, { key: "Home" });
    expect(document.activeElement).toBe(alpha);
  });

  it("should not handle arrow keys by default", () => {
    render(<ButtonGroup options={options} value={2} groupAriaLabel="Group" />);
    const [, beta] = screen.getAllByRole("button");
    beta.focus();
    fireEvent.keyDown(beta, { key: "ArrowRight" });
    expect(document.activeElement).toBe(beta);
  });
});
