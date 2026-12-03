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

  describe("type icon", () => {
    const TestIcon = (props: React.SVGProps<SVGSVGElement>) => <svg {...props} />;

    it("should name the icon content with the avatar's aria-label", () => {
      const { getAllByRole, getByTestId } = renderComponent({ type: "icon", icon: TestIcon, "aria-label": "Product" });
      const images = getAllByRole("img");
      expect(images).toHaveLength(1);
      expect(images[0]).toHaveAttribute("aria-label", "Product");
      expect(images[0]).toBe(getByTestId(ComponentDefaultTestId.AVATAR_CONTENT));
    });

    it("should keep the labelled icon content out of the tab order", () => {
      const { getByTestId } = renderComponent({ type: "icon", icon: TestIcon, "aria-label": "Product" });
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
