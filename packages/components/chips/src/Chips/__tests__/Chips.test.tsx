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

  describe("wrapper aria-label", () => {
    it("Should keep aria-label on a non-clickable chip's root by default", () => {
      render(<Chips label={label} readOnly />);
      const root = screen.getByTestId(defaultTestId);
      expect(root).toHaveAttribute("aria-label", label);
      expect(root).not.toHaveAttribute("role");
    });

    it("Should omit aria-label from a non-clickable chip's root when shouldOmitWrapperAriaLabel is set", () => {
      render(<Chips label={label} readOnly shouldOmitWrapperAriaLabel />);
      const root = screen.getByTestId(defaultTestId);
      expect(root).not.toHaveAttribute("aria-label");
      expect(root).not.toHaveAttribute("role");
      expect(root).toHaveTextContent(label);
    });

    it("Should not emit an empty aria-label when shouldOmitWrapperAriaLabel is set and the label is not a string", () => {
      render(<Chips label={<span>{label}</span>} readOnly shouldOmitWrapperAriaLabel />);
      expect(screen.getByTestId(defaultTestId)).not.toHaveAttribute("aria-label");
    });

    it("Should ignore an explicit aria-label on a non-clickable chip when shouldOmitWrapperAriaLabel is set", () => {
      render(<Chips label={label} aria-label="Custom" readOnly shouldOmitWrapperAriaLabel />);
      expect(screen.getByTestId(defaultTestId)).not.toHaveAttribute("aria-label");
    });

    it("Should keep the accessible name on a clickable chip's button root when shouldOmitWrapperAriaLabel is set", () => {
      render(<Chips label={label} onClick={vi.fn()} readOnly shouldOmitWrapperAriaLabel />);
      expect(screen.getByRole("button", { name: label })).toHaveAttribute("aria-label", label);
    });
  });
});
