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

  describe("accessible name and role", () => {
    it("names the focusable element and gives it a button role", () => {
      const { container, getByRole, getByTestId } = renderComponent({ "aria-label": "Julia Martinez" });

      const focusableElement = getByRole("button", { name: "Julia Martinez" });
      expect(focusableElement).toHaveAttribute("tabindex", "0");
      expect(container.querySelector('[tabindex="0"]')).toBe(focusableElement);
      expect(getByTestId(ComponentDefaultTestId.AVATAR_CONTENT)).not.toHaveAttribute("aria-label");
    });

    it("uses the supplied role instead of the default button role", () => {
      const { getByRole } = renderComponent({ "aria-label": "Design Team", role: "img" });

      expect(getByRole("img", { name: "Design Team" })).toHaveAttribute("tabindex", "0");
    });

    it("keeps the image alt text", () => {
      const { getByRole, getByAltText } = renderComponent({
        type: "img",
        src: "person.png",
        "aria-label": "Julia Martinez"
      });

      expect(getByRole("button", { name: "Julia Martinez" })).toBeInTheDocument();
      expect(getByAltText("Julia Martinez")).toBeInTheDocument();
    });

    it("makes the focusable element of a clickable avatar the only button", () => {
      const { container, getAllByRole } = renderComponent({ "aria-label": "Julia Martinez", onClick: vi.fn() });

      const buttons = getAllByRole("button");
      expect(buttons).toHaveLength(1);
      expect(buttons[0]).toBe(container.querySelector('[tabindex="0"]'));
      expect(buttons[0]).toHaveAccessibleName("Julia Martinez");
    });

    it("calls onClick when Enter or Space is pressed on the focused clickable avatar", () => {
      const onClick = vi.fn();
      const { getByRole } = renderComponent({ "aria-label": "Julia Martinez", onClick });

      const button = getByRole("button", { name: "Julia Martinez" });
      fireEvent.keyDown(button, { key: "Enter" });
      fireEvent.keyDown(button, { key: " " });
      expect(onClick).toHaveBeenCalledTimes(2);
    });

    it("keeps the button role on the wrapper of a clickable avatar that is not focusable", () => {
      const { container } = renderComponent({ "aria-label": "Julia Martinez", onClick: vi.fn(), disabled: true });

      expect(container.querySelector('[role="button"]')).toHaveAttribute("tabindex", "-1");
      expect(container.querySelector('[tabindex="-1"][role="button"] [role]')).toBeNull();
    });

    it("keeps the name and role on the content element when the avatar is not focusable", () => {
      const { container, getByTestId } = renderComponent({
        "aria-label": "Julia Martinez",
        role: "img",
        withoutTooltip: true
      });

      const avatarContentWrapper = container.querySelector('[tabindex="-1"]');
      expect(avatarContentWrapper).not.toHaveAttribute("aria-label");
      expect(avatarContentWrapper).not.toHaveAttribute("role");
      expect(getByTestId(ComponentDefaultTestId.AVATAR_CONTENT)).toHaveAttribute("aria-label", "Julia Martinez");
      expect(getByTestId(ComponentDefaultTestId.AVATAR_CONTENT)).toHaveAttribute("role", "img");
    });
  });

  describe("type icon", () => {
    const TestIcon = (props: React.SVGProps<SVGSVGElement>) => <svg {...props} />;

    it("should name the icon content with the avatar's aria-label when the avatar is not focusable", () => {
      const { getAllByRole, getByTestId } = renderComponent({
        type: "icon",
        icon: TestIcon,
        "aria-label": "Product",
        tabIndex: -1
      });
      const images = getAllByRole("img");
      expect(images).toHaveLength(1);
      expect(images[0]).toHaveAttribute("aria-label", "Product");
      expect(images[0]).toBe(getByTestId(ComponentDefaultTestId.AVATAR_CONTENT));
    });

    it("should keep the labelled icon content out of the tab order", () => {
      const { getByTestId } = renderComponent({
        type: "icon",
        icon: TestIcon,
        "aria-label": "Product",
        tabIndex: -1
      });
      expect(getByTestId(ComponentDefaultTestId.AVATAR_CONTENT)).toHaveAttribute("tabindex", "-1");
    });

    it("should not change the icon content when no aria-label is given", () => {
      const { getByTestId } = renderComponent({ type: "icon", icon: TestIcon });
      const content = getByTestId(ComponentDefaultTestId.AVATAR_CONTENT);
      expect(content).toHaveAttribute("role", "img");
      expect(content).toHaveAttribute("aria-hidden", "false");
      expect(content).not.toHaveAttribute("aria-label");
      expect(content).not.toHaveAttribute("tabindex");
    });
  });
});
