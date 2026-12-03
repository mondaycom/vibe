import { vi, afterEach, describe, it, expect } from "vitest";
import React from "react";
import { cleanup } from "@testing-library/react-hooks";
import { fireEvent, render } from "@testing-library/react";
import Avatar, { type AvatarProps } from "../Avatar";
import { ComponentDefaultTestId } from "@vibe/shared";

const renderComponent = (props: AvatarProps) => {
  return render(<Avatar {...props} />);
};

describe("avatar", () => {
  afterEach(() => {
    cleanup();
  });

  it("onClick callback should be called after clicking the element", () => {
    const onClickCallback = vi.fn();
    const { getByTestId } = renderComponent({ onClick: onClickCallback });
    const component = getByTestId(ComponentDefaultTestId.CLICKABLE);
    fireEvent.click(component);
    expect(onClickCallback.mock.calls.length).toBe(1);
  });

  describe("ariaTarget", () => {
    it("leaves the name and role on the content element by default", () => {
      const { container, getByTestId } = renderComponent({ "aria-label": "Julia Martinez", role: "img" });

      const focusableElement = container.querySelector('[tabindex="0"]');
      expect(focusableElement).not.toBeNull();
      expect(focusableElement).not.toHaveAttribute("aria-label");
      expect(focusableElement).not.toHaveAttribute("role");
      expect(getByTestId(ComponentDefaultTestId.AVATAR_CONTENT)).toHaveAttribute("aria-label", "Julia Martinez");
      expect(getByTestId(ComponentDefaultTestId.AVATAR_CONTENT)).toHaveAttribute("role", "img");
    });

    it("names the focusable element and gives it a button role when set to focusableElement", () => {
      const { container, getByRole, getByTestId } = renderComponent({
        "aria-label": "Julia Martinez",
        ariaTarget: "focusableElement"
      });

      const focusableElement = getByRole("button", { name: "Julia Martinez" });
      expect(focusableElement).toHaveAttribute("tabindex", "0");
      expect(container.querySelector('[tabindex="0"]')).toBe(focusableElement);
      expect(getByTestId(ComponentDefaultTestId.AVATAR_CONTENT)).not.toHaveAttribute("aria-label");
    });

    it("uses the supplied role instead of the default button role", () => {
      const { getByRole } = renderComponent({
        "aria-label": "Design Team",
        role: "img",
        ariaTarget: "focusableElement"
      });

      expect(getByRole("img", { name: "Design Team" })).toHaveAttribute("tabindex", "0");
    });

    it("keeps the image alt text when naming the focusable element", () => {
      const { getByRole, getByAltText } = renderComponent({
        type: "img",
        src: "person.png",
        "aria-label": "Julia Martinez",
        ariaTarget: "focusableElement"
      });

      expect(getByRole("button", { name: "Julia Martinez" })).toBeInTheDocument();
      expect(getByAltText("Julia Martinez")).toBeInTheDocument();
    });

    it("does not add a nested button role to a clickable avatar", () => {
      const { container } = renderComponent({
        "aria-label": "Julia Martinez",
        ariaTarget: "focusableElement",
        onClick: vi.fn()
      });

      const focusableElement = container.querySelector('[tabindex="0"]');
      expect(focusableElement).toHaveAttribute("aria-label", "Julia Martinez");
      expect(focusableElement).not.toHaveAttribute("role");
    });

    it("does not add a role when the avatar is not focusable", () => {
      const { container } = renderComponent({
        "aria-label": "Julia Martinez",
        ariaTarget: "focusableElement",
        withoutTooltip: true
      });

      const avatarContentWrapper = container.querySelector('[tabindex="-1"]');
      expect(avatarContentWrapper).toHaveAttribute("aria-label", "Julia Martinez");
      expect(avatarContentWrapper).not.toHaveAttribute("role");
    });
  });
});
