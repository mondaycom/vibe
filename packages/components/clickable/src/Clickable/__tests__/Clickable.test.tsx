import { vi, afterEach, describe, it, expect } from "vitest";
import React from "react";
import { cleanup, fireEvent, render } from "@testing-library/react";
import Clickable, { type ClickableProps } from "../Clickable";
import userEvent from "@testing-library/user-event";
import { getTestId, ComponentDefaultTestId } from "@vibe/shared";

const renderComponent = (props: ClickableProps) => {
  return render(<Clickable {...props} />);
};

describe("Clickable tests", () => {
  const defaultTestId = getTestId(ComponentDefaultTestId.CLICKABLE);
  afterEach(() => {
    cleanup();
  });

  it("should call the onClick callback when clicked", () => {
    const onClick = vi.fn();
    const { getByTestId } = renderComponent({ onClick });
    const component = getByTestId(defaultTestId);
    fireEvent.click(component);
    expect(onClick.mock.calls.length).toBe(1);
  });

  it("should call the onClick callback when focused and enter pressed", () => {
    const onClick = vi.fn();
    const { getByTestId } = renderComponent({ onClick });
    const component = getByTestId(defaultTestId);
    component.focus();
    userEvent.keyboard("{enter}");
    expect(onClick.mock.calls.length).toBe(1);
  });

  it("should call the onClick callback when focused and space pressed", () => {
    const onClick = vi.fn();
    const { getByTestId } = renderComponent({ onClick });
    const component = getByTestId(defaultTestId);
    component.focus();
    userEvent.keyboard("{space}");
    expect(onClick.mock.calls.length).toBe(1);
  });

  describe("Space key default action", () => {
    it("should prevent the default action of Space pressed on the clickable itself", () => {
      const onClick = vi.fn();
      const { getByTestId } = renderComponent({ onClick });
      expect(fireEvent.keyDown(getByTestId(defaultTestId), { key: " " })).toBe(false);
      expect(onClick).toHaveBeenCalledTimes(1);
    });

    it("should not prevent the default action of Enter", () => {
      const onClick = vi.fn();
      const { getByTestId } = renderComponent({ onClick });
      expect(fireEvent.keyDown(getByTestId(defaultTestId), { key: "Enter" })).toBe(true);
      expect(onClick).toHaveBeenCalledTimes(1);
    });

    it("should not prevent the default action of Space bubbling from a nested element", () => {
      const onClick = vi.fn();
      const { getByLabelText } = render(
        <Clickable onClick={onClick}>
          <input aria-label="nested" />
        </Clickable>
      );
      expect(fireEvent.keyDown(getByLabelText("nested"), { key: " " })).toBe(true);
      expect(onClick).toHaveBeenCalledTimes(1);
    });

    it("should not handle Space when disabled", () => {
      const onClick = vi.fn();
      const { getByTestId } = renderComponent({ onClick, disabled: true });
      expect(fireEvent.keyDown(getByTestId(defaultTestId), { key: " " })).toBe(true);
      expect(onClick).not.toHaveBeenCalled();
    });
  });

  describe("a11y", () => {
    it("should add the label", () => {
      const ariaLabel = "Lable Name";
      const { getByLabelText } = renderComponent({ "aria-label": ariaLabel });
      const element = getByLabelText(ariaLabel);
      expect(element).toBeTruthy();
    });

    it("should render the aria-haspopup token verbatim rather than coercing it to a boolean", () => {
      const { getByTestId } = renderComponent({ "aria-haspopup": "dialog" });
      expect(getByTestId(defaultTestId).getAttribute("aria-haspopup")).toBe("dialog");
    });

    it("should still support a boolean aria-haspopup", () => {
      const { getByTestId } = renderComponent({ "aria-haspopup": true });
      expect(getByTestId(defaultTestId).getAttribute("aria-haspopup")).toBe("true");
    });

    it("should omit aria-haspopup when it is not provided", () => {
      const { getByTestId } = renderComponent({});
      expect(getByTestId(defaultTestId).hasAttribute("aria-haspopup")).toBe(false);
    });
  });
});
