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

  describe("non-clickable root aria-label", () => {
    it("Should not repeat the visible label as aria-label", () => {
      render(<Chips label={label} readOnly />);
      const root = screen.getByTestId(defaultTestId);

      expect(root).not.toHaveAttribute("aria-label");
      expect(root).toHaveTextContent(label);
    });

    it("Should keep an explicit aria-label that equals the label", () => {
      render(<Chips label={label} aria-label={label} readOnly />);

      expect(screen.getByTestId(defaultTestId)).toHaveAttribute("aria-label", label);
    });

    it("Should not emit an empty aria-label when the label is not a string", () => {
      render(<Chips label={<span>{label}</span>} readOnly />);

      expect(screen.getByTestId(defaultTestId)).not.toHaveAttribute("aria-label");
    });

    it("Should keep an explicit aria-label that differs from the label", () => {
      render(<Chips label={label} aria-label="Custom" readOnly />);

      expect(screen.getByTestId(defaultTestId)).toHaveAttribute("aria-label", "Custom");
    });

    it("Should keep the accessible name on a clickable chip's button root", () => {
      render(<Chips label={label} onClick={vi.fn()} readOnly />);

      expect(screen.getByRole("button", { name: label })).toHaveAttribute("aria-label", label);
    });
  });

  describe("clickable and removable", () => {
    const contentTestId = `${defaultTestId}-clickable-content`;
    const closeTestId = `${defaultTestId}-close`;

    it("Should render the content in a sibling button of the close button", () => {
      render(<Chips onClick={vi.fn()} label={label} />);
      const chip = screen.getByTestId(defaultTestId);
      const contentButton = screen.getByTestId(contentTestId);

      expect(chip).not.toHaveAttribute("role");
      expect(chip).not.toHaveAttribute("tabindex");
      expect(chip).not.toHaveAttribute("aria-label");
      expect(contentButton.tagName).toBe("BUTTON");
      expect(contentButton).not.toContainElement(screen.getByTestId(closeTestId));
      expect(contentButton.querySelector("div")).not.toBeInTheDocument();
    });

    it("Should name the content button and the close button separately", () => {
      render(<Chips onClick={vi.fn()} label={label} closeButtonAriaLabel="Remove Chip" />);

      expect(screen.getByRole("button", { name: label })).toBe(screen.getByTestId(contentTestId));
      expect(screen.getByRole("button", { name: "Remove Chip" })).toBe(screen.getByTestId(closeTestId));
    });

    it("Should call onClick once when the content button is clicked", () => {
      const onClick = vi.fn();
      render(<Chips onClick={onClick} label={label} />);
      fireEvent.click(screen.getByTestId(contentTestId));

      expect(onClick.mock.calls.length).toBe(1);
    });

    it("Should not call onClick when the close button is clicked", () => {
      const onClick = vi.fn();
      render(<Chips onClick={onClick} label={label} />);
      fireEvent.click(screen.getByTestId(closeTestId));

      expect(onClick.mock.calls.length).toBe(0);
    });

    it("Should keep the button semantics on the chip when it is read only", () => {
      render(<Chips onClick={vi.fn()} label={label} readOnly />);
      const chip = screen.getByTestId(defaultTestId);

      expect(chip).toHaveAttribute("role", "button");
      expect(chip).toHaveAttribute("tabindex", "0");
      expect(screen.queryByTestId(contentTestId)).not.toBeInTheDocument();
      expect(screen.queryByTestId(closeTestId)).not.toBeInTheDocument();
    });

    it("Should not render a content button when there is no click handler", () => {
      render(<Chips label={label} />);

      expect(screen.queryByTestId(contentTestId)).not.toBeInTheDocument();
      expect(screen.getByTestId(defaultTestId)).not.toHaveAttribute("role");
    });
  });
  describe("avatars", () => {
    it("Should hide image avatars from assistive technology, since the label names the chip", () => {
      const { container } = render(<Chips label="Julia Martinez" leftAvatar="person.png" rightAvatar="person.png" />);

      const images = container.querySelectorAll("img");
      expect(images).toHaveLength(2);
      images.forEach(image => expect(image.closest('[aria-hidden="true"]')).not.toBeNull());
      expect(screen.queryByRole("img")).not.toBeInTheDocument();
      expect(screen.getByText("Julia Martinez")).toBeInTheDocument();
    });

    it("Should hide text avatars from assistive technology", () => {
      render(<Chips label="Julia Martinez" leftAvatar="JM" leftAvatarType="text" />);

      expect(screen.getByText("JM").closest('[aria-hidden="true"]')).not.toBeNull();
    });
  });
});
