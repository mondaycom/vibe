import { vi, beforeEach, describe, it, expect, type Mock } from "vitest";
import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import Link from "../Link";

describe("Link", () => {
  const ariaLabel = "Read more about the interesting article";
  const text = "Read More";
  const href = "https://www.monday.com";

  let onClickMock: Mock;

  beforeEach(() => {
    onClickMock = vi.fn();
    render(<Link text={text} onClick={onClickMock} href={href} aria-label={ariaLabel} />);
  });

  describe("default props", () => {
    it("should open link in a new window", () => {
      const element = screen.getByText(text).closest("a");
      expect(element.target).toBe("_blank");
    });

    it("should open link to have noreferrer attribute", () => {
      const element = screen.getByText(text).closest("a");
      expect(element.rel).toBe("noreferrer");
    });
  });

  it("should call onClick", () => {
    const element = screen.getByText(text).closest("a");
    fireEvent.click(element);
    expect(onClickMock.mock.calls.length).toBe(1);
  });

  it("should have the correct href", () => {
    const element = screen.getByText(text).closest("a");
    expect(element.href).toBe(`${href}/`);
  });

  it("should have the correct target", () => {
    const { getByText } = render(<Link href="#" text="test text" target="_self" />);
    const element = getByText("test text").closest("a");
    expect(element.target).toBe("_self");
  });

  it("should apply aria label correctly", () => {
    const element = screen.getByLabelText(ariaLabel);
    expect(element).toBeTruthy();
  });

  it("should not render empty id or ARIA attributes when they are not provided", () => {
    const { getByText } = render(<Link href="#" text="no aria" />);
    const element = getByText("no aria").closest("a");
    expect(element).not.toHaveAttribute("id");
    expect(element).not.toHaveAttribute("aria-label");
    expect(element).not.toHaveAttribute("aria-labelledby");
    expect(element).not.toHaveAttribute("aria-describedby");
    expect(element).toHaveAttribute("data-testid", "link");
  });

  it("should forward id and ARIA attributes when provided", () => {
    const { getByText } = render(
      <Link href="#" text="with aria" id="my-link" aria-labelledby="label-id" aria-describedby="desc-id" />
    );
    const element = getByText("with aria").closest("a");
    expect(element).toHaveAttribute("id", "my-link");
    expect(element).toHaveAttribute("aria-labelledby", "label-id");
    expect(element).toHaveAttribute("aria-describedby", "desc-id");
    expect(element).toHaveAttribute("data-testid", "link_my-link");
  });
});
