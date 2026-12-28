import { vi, beforeEach, describe, it, expect, type Mock } from "vitest";
import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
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

  describe("selectionPattern", () => {
    const patternOptions = [
      { value: 1, text: "Alpha" },
      { value: 2, text: "Beta", disabled: true },
      { value: 3, text: "Gamma" }
    ];

    const renderGroup = (selectionPattern?: "none" | "toggleGroup", onSelect?: Mock) => {
      const { container } = render(
        <ButtonGroup
          options={patternOptions}
          value={1}
          groupAriaLabel="Pattern"
          selectionPattern={selectionPattern}
          onSelect={onSelect}
        />
      );
      return within(container).getAllByRole("button");
    };

    it("should report the selected state through aria-pressed by default", () => {
      const [alpha, beta, gamma] = renderGroup();

      expect(alpha).toHaveAttribute("aria-pressed", "true");
      expect(beta).toHaveAttribute("aria-pressed", "false");
      expect(gamma).toHaveAttribute("aria-pressed", "false");
    });

    it("should not add a roving tabindex by default", () => {
      const buttons = renderGroup();

      buttons.forEach(button => expect(button).not.toHaveAttribute("tabindex"));
    });

    it("should omit aria-label from the group container when no groupAriaLabel is given", () => {
      const { container } = render(<ButtonGroup options={patternOptions} />);

      expect(within(container).getByRole("group")).not.toHaveAttribute("aria-label");
    });

    it("should keep reporting the selected state through aria-pressed when opted in", () => {
      const [alpha, beta, gamma] = renderGroup("toggleGroup");

      expect(alpha).toHaveAttribute("aria-pressed", "true");
      expect(beta).toHaveAttribute("aria-pressed", "false");
      expect(gamma).toHaveAttribute("aria-pressed", "false");
    });

    it("should make the group a single tab stop on the selected option when opted in", () => {
      const [alpha, beta, gamma] = renderGroup("toggleGroup");

      expect(alpha).toHaveAttribute("tabindex", "0");
      expect(beta).toHaveAttribute("tabindex", "-1");
      expect(gamma).toHaveAttribute("tabindex", "-1");
    });

    it("should move focus with the arrow keys, skipping disabled options, when opted in", () => {
      const [alpha, , gamma] = renderGroup("toggleGroup");

      alpha.focus();
      fireEvent.keyDown(alpha, { key: "ArrowRight" });
      expect(gamma).toHaveFocus();

      fireEvent.keyDown(gamma, { key: "ArrowRight" });
      expect(alpha).toHaveFocus();

      fireEvent.keyDown(alpha, { key: "End" });
      expect(gamma).toHaveFocus();

      fireEvent.keyDown(gamma, { key: "Home" });
      expect(alpha).toHaveFocus();
    });

    it("should still select an option on activation when opted in", () => {
      const onSelect = vi.fn();
      const [, , gamma] = renderGroup("toggleGroup", onSelect);

      fireEvent.click(gamma);

      expect(onSelect).toHaveBeenCalledWith(3, "");
    });

    it("should not handle the arrow keys by default", () => {
      const [alpha] = renderGroup();

      alpha.focus();
      fireEvent.keyDown(alpha, { key: "ArrowRight" });

      expect(alpha).toHaveFocus();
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
