import { vi, describe, it, expect } from "vitest";
import React from "react";
import { render, fireEvent, screen } from "@testing-library/react";
import Chips from "../Chips";
import { getTestId, ComponentDefaultTestId } from "@vibe/shared";

describe("Chips tests", () => {
  const label = "Chip";
  const defaultTestId = getTestId(ComponentDefaultTestId.CHIP);
  const className = "test-class";

  it("Should call the onDelete callback when on close button clicked", () => {
    const testId = `${defaultTestId}-close`;
    const onDeletedMock = vi.fn();
    render(<Chips className={className} onDelete={onDeletedMock} label={label} />);
    fireEvent.click(screen.getByTestId(testId));
    expect(onDeletedMock.mock.calls.length).toBe(1);
  });
  it("Should call onClick callback when chips clicked", () => {
    const onClick = vi.fn();
    render(<Chips className={className} onClick={onClick} label={label} />);
    fireEvent.click(screen.getByTestId(defaultTestId));
    expect(onClick.mock.calls.length).toBe(1);
  });
  it("Should call the onMousedown callback when mouse down", () => {
    const onMouseDown = vi.fn();
    render(<Chips className={className} onMouseDown={onMouseDown} label={label} />);
    fireEvent.mouseDown(screen.getByTestId(defaultTestId));
    expect(onMouseDown.mock.calls.length).toBe(1);
  });
  it("Should not call onClick callback when chips clicked with disabled state", () => {
    const onClick = vi.fn();
    render(<Chips className={className} onClick={onClick} label={label} disabled />);
    fireEvent.click(screen.getByTestId(defaultTestId));
    expect(onClick.mock.calls.length).toBe(0);
  });
  it("Should call the onMousedown callback when mouse down with disabled state", () => {
    const onMouseDown = vi.fn();
    render(<Chips className={className} onMouseDown={onMouseDown} label={label} disabled />);
    fireEvent.click(screen.getByTestId(defaultTestId));
    expect(onMouseDown.mock.calls.length).toBe(0);
  });

  describe("clickableTarget", () => {
    const contentTestId = `${defaultTestId}-clickable-content`;
    const closeTestId = `${defaultTestId}-close`;

    it("Should nest the close button inside the clickable wrapper by default", () => {
      render(<Chips onClick={vi.fn()} label={label} />);
      const chip = screen.getByTestId(defaultTestId);

      expect(chip).toHaveAttribute("role", "button");
      expect(chip).toContainElement(screen.getByTestId(closeTestId));
      expect(screen.queryByTestId(contentTestId)).not.toBeInTheDocument();
    });

    it('Should render the content in a sibling button of the close button when set to "content"', () => {
      render(<Chips onClick={vi.fn()} label={label} clickableTarget="content" />);
      const chip = screen.getByTestId(defaultTestId);
      const contentButton = screen.getByTestId(contentTestId);

      expect(chip).not.toHaveAttribute("role");
      expect(chip).not.toHaveAttribute("tabindex");
      expect(contentButton.tagName).toBe("BUTTON");
      expect(contentButton).not.toContainElement(screen.getByTestId(closeTestId));
    });

    it('Should name the content button and the close button separately when set to "content"', () => {
      render(<Chips onClick={vi.fn()} label={label} clickableTarget="content" closeButtonAriaLabel="Remove Chip" />);

      expect(screen.getByTestId(contentTestId)).toHaveAttribute("aria-label", label);
      expect(screen.getByRole("button", { name: "Remove Chip" })).toBe(screen.getByTestId(closeTestId));
    });

    it('Should call onClick when the content button is clicked when set to "content"', () => {
      const onClick = vi.fn();
      render(<Chips onClick={onClick} label={label} clickableTarget="content" />);
      fireEvent.click(screen.getByTestId(contentTestId));

      expect(onClick.mock.calls.length).toBe(1);
    });

    it('Should not call onClick when the chip is disabled when set to "content"', () => {
      const onClick = vi.fn();
      render(<Chips onClick={onClick} label={label} clickableTarget="content" disabled />);
      const contentButton = screen.getByTestId(contentTestId);
      fireEvent.click(contentButton);

      expect(contentButton).toBeDisabled();
      expect(onClick.mock.calls.length).toBe(0);
    });

    it('Should keep the chip non-interactive when there is no click handler and it is set to "content"', () => {
      render(<Chips label={label} clickableTarget="content" />);

      expect(screen.queryByTestId(contentTestId)).not.toBeInTheDocument();
      expect(screen.getByTestId(defaultTestId)).not.toHaveAttribute("role");
    });
  });
});
