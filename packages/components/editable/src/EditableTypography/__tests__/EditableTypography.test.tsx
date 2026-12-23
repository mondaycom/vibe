import { vi, afterEach, beforeEach, describe, it, expect } from "vitest";
import React from "react";
import { fireEvent, render, cleanup, screen, within } from "@testing-library/react";
import EditableTypography from "../EditableTypography";
import { Text } from "@vibe/typography";

describe("EditableTypography - IME composition with onKeyDown", () => {
  afterEach(() => {
    cleanup();
  });

  it("should ignore Enter keydown while composing (single-line) and commit after composition ends", () => {
    const onChange = vi.fn();
    render(
      <EditableTypography value="Editable text" onChange={onChange} component={Text} typographyClassName="typography" />
    );

    const button = screen.getByRole("button");
    fireEvent.click(button);

    const input = screen.getByRole("input");
    fireEvent.change(input, { target: { value: "新しい" } });

    fireEvent.keyDown(input, { key: "Enter", isComposing: true });

    expect(screen.getByRole("input")).toBeInTheDocument();
    expect(onChange).not.toHaveBeenCalled();

    fireEvent.keyDown(input, { key: "Enter", isComposing: false });

    expect(within(screen.getByRole("button")).getByText("新しい")).toBeInTheDocument();
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith("新しい");
  });

  it("should ignore Escape keydown while composing (single-line) and cancel after composition ends", () => {
    const onChange = vi.fn();
    render(
      <EditableTypography value="Editable text" onChange={onChange} component={Text} typographyClassName="typography" />
    );

    const button = screen.getByRole("button");
    fireEvent.click(button);

    const input = screen.getByRole("input");
    fireEvent.change(input, { target: { value: "中" } });

    fireEvent.keyDown(input, { key: "Escape", isComposing: true });

    expect(screen.getByRole("input")).toBeInTheDocument();
    expect(onChange).not.toHaveBeenCalled();

    fireEvent.keyDown(input, { key: "Escape", isComposing: false });

    expect(within(screen.getByRole("button")).getByText("Editable text")).toBeInTheDocument();
    expect(onChange).not.toHaveBeenCalled();
  });

  it("should ignore Enter keydown while composing (multiline) and commit after composition ends", () => {
    const onChange = vi.fn();
    render(
      <EditableTypography
        value="Editable text"
        onChange={onChange}
        component={Text}
        typographyClassName="typography"
        multiline
      />
    );

    const button = screen.getByRole("button");
    fireEvent.click(button);

    const textarea = screen.getByRole("textbox");
    fireEvent.change(textarea, { target: { value: "新しい" } });

    fireEvent.keyDown(textarea, { key: "Enter", isComposing: true });

    expect(screen.getByRole("textbox")).toBeInTheDocument();
    expect(onChange).not.toHaveBeenCalled();

    fireEvent.keyDown(textarea, { key: "Enter", isComposing: false });

    expect(within(screen.getByRole("button")).getByText("新しい")).toBeInTheDocument();
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith("新しい");
  });

  it("should ignore Escape keydown while composing (multiline) and cancel after composition ends", () => {
    const onChange = vi.fn();
    render(
      <EditableTypography
        value="Editable text"
        onChange={onChange}
        component={Text}
        typographyClassName="typography"
        multiline
      />
    );

    const button = screen.getByRole("button");
    fireEvent.click(button);

    const textarea = screen.getByRole("textbox");
    fireEvent.change(textarea, { target: { value: "中" } });

    fireEvent.keyDown(textarea, { key: "Escape", isComposing: true });

    expect(screen.getByRole("textbox")).toBeInTheDocument();
    expect(onChange).not.toHaveBeenCalled();

    fireEvent.keyDown(textarea, { key: "Escape", isComposing: false });

    expect(within(screen.getByRole("button")).getByText("Editable text")).toBeInTheDocument();
    expect(onChange).not.toHaveBeenCalled();
  });
});

describe("EditableTypography - input size measurement", () => {
  let measuredElements: Element[] = [];

  beforeEach(() => {
    measuredElements = [];
    vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function (this: Element) {
      measuredElements.push(this);
      return { width: 120, height: 20, top: 0, left: 0, right: 120, bottom: 20, x: 0, y: 0, toJSON: () => {} };
    });
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("should not measure the typography while not in edit mode", () => {
    const { rerender } = render(
      <EditableTypography value="Editable text" component={Text} typographyClassName="typography" />
    );
    rerender(<EditableTypography value="Updated text" component={Text} typographyClassName="typography" />);

    const typography = screen.getByText("Updated text");
    expect(measuredElements).not.toContain(typography);
  });

  it("should size the input from the typography when entering edit mode", () => {
    render(<EditableTypography value="Editable text" component={Text} typographyClassName="typography" />);
    const typography = screen.getByText("Editable text");

    fireEvent.click(screen.getByRole("button"));

    expect(measuredElements).toContain(typography);
    expect(screen.getByRole("input").style.getPropertyValue("--input-width")).toBe("120px");
  });
});

describe("EditableTypography - SPACE must not scroll the page", () => {
  afterEach(() => {
    cleanup();
  });

  // fireEvent returns false when the dispatched event had its default prevented, which is what stops
  // the browser from scrolling the page on SPACE.
  it("should prevent the default SPACE action on a readOnly instance", () => {
    render(<EditableTypography value="Editable text" readOnly component={Text} typographyClassName="typography" />);

    expect(fireEvent.keyDown(screen.getByRole("button"), { key: " " })).toBe(false);
    expect(screen.getByRole("button")).toBeInTheDocument();
  });

  it("should prevent the default SPACE action on a readOnly instance when focusTarget is root", () => {
    render(
      <EditableTypography
        value="Editable text"
        readOnly
        focusTarget="root"
        component={Text}
        typographyClassName="typography"
      />
    );

    expect(fireEvent.keyDown(screen.getByRole("button"), { key: " " })).toBe(false);
  });

  it("should prevent the default SPACE action when SPACE enters edit mode", () => {
    render(<EditableTypography value="Editable text" component={Text} typographyClassName="typography" />);

    expect(fireEvent.keyDown(screen.getByRole("button"), { key: " " })).toBe(false);
    // the wrapper drops its button role once editing starts
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("should not prevent SPACE while editing, so it can still be typed into the field", () => {
    render(<EditableTypography value="Editable text" component={Text} typographyClassName="typography" multiline />);

    fireEvent.click(screen.getByRole("button"));

    expect(fireEvent.keyDown(screen.getByRole("textbox"), { key: " " })).toBe(true);
  });
});

describe("EditableTypography - focusTarget", () => {
  afterEach(() => {
    cleanup();
  });

  it("should keep the text element focusable by default", () => {
    render(
      <EditableTypography
        data-testid="editable"
        value="Editable text"
        aria-label="Widget title"
        component={Text}
        typographyClassName="typography"
      />
    );

    expect(screen.getByText("Editable text")).toHaveAttribute("tabindex", "0");
    expect(screen.getByTestId("editable")).not.toHaveAttribute("tabindex");
  });

  it("should carry focus, the button role and the accessible name on one element when focusTarget is root", () => {
    render(
      <EditableTypography
        data-testid="editable"
        value="Editable text"
        aria-label="Widget title"
        focusTarget="root"
        component={Text}
        typographyClassName="typography"
      />
    );

    const root = screen.getByTestId("editable");
    expect(root).toHaveAttribute("tabindex", "0");
    expect(root).toHaveAttribute("role", "button");
    expect(root).toHaveAccessibleName("Widget title");
    expect(screen.getByText("Editable text")).not.toHaveAttribute("tabindex");
  });

  it("should not leave the root focusable while editing when focusTarget is root", () => {
    render(
      <EditableTypography
        data-testid="editable"
        value="Editable text"
        focusTarget="root"
        isEditMode
        component={Text}
        typographyClassName="typography"
      />
    );

    expect(screen.getByTestId("editable")).not.toHaveAttribute("tabindex");
  });
});
