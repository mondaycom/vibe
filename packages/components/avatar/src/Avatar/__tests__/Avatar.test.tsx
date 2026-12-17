import { vi, afterEach, describe, it, expect } from "vitest";
import React from "react";
import { cleanup } from "@testing-library/react-hooks";
import { fireEvent, render } from "@testing-library/react";
import Avatar, { type AvatarProps } from "../Avatar";
import { ComponentDefaultTestId, getContrastingTextColorForElementColor } from "@vibe/shared";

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

  it("uses fixed dark text on pale content fills for initials contrast", () => {
    expect(getContrastingTextColorForElementColor("peach")).toBe("var(--fixed-dark-color)");
    expect(getContrastingTextColorForElementColor("chili-blue")).toBe("var(--fixed-dark-color)");
  });

  it("keeps on-primary text on dark content fills", () => {
    expect(getContrastingTextColorForElementColor("dark_purple")).toBe("var(--text-color-on-primary)");
    expect(getContrastingTextColorForElementColor("berry")).toBe("var(--text-color-on-primary)");
  });
});
