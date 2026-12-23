import { vi, afterEach, beforeEach, describe, it, expect } from "vitest";
import React from "react";
import { fireEvent, render, cleanup, screen, within } from "@testing-library/react";
import EditableTypography from "../EditableTypography";
import { Text } from "@vibe/typography";

describe("EditableTypography - accessible name and role", () => {
  afterEach(() => {
    cleanup();
  });

  it("should expose the native textbox role on the edit-mode input rather than an invalid role", () => {
    render(<EditableTypography value="Editable text" component={Text} typographyClassName="typography" />);

    fireEvent.click(screen.getByRole("button"));

    expect(screen.getByRole("textbox")).toBeInstanceOf(HTMLInputElement);
    expect(screen.getByRole("textbox")).not.toHaveAttribute("role");
  });

  it("should associate the edit-mode input with an external label via aria-labelledby", () => {
    render(
      <>
        <span id="name-label">Full name</span>
        <EditableTypography
          value="Erika Congreves"
          aria-labelledby="name-label"
          component={Text}
          typographyClassName="typography"
        />
      </>
    );

    fireEvent.click(screen.getByRole("button"));

    const input = screen.getByRole("textbox");
    expect(input).toHaveAttribute("aria-labelledby", "name-label");
    expect(screen.getAllByLabelText("Full name")).toContain(input);
    expect(document.getElementById("name-label")).toHaveTextContent("Full name");
  });

  it("should associate the multiline edit-mode textarea with an external label via aria-labelledby", () => {
    render(
      <>
        <span id="bio-label">Biography</span>
        <EditableTypography
          value="Some bio"
          aria-labelledby="bio-label"
          multiline
          component={Text}
          typographyClassName="typography"
        />
      </>
    );

    fireEvent.click(screen.getByRole("button"));

    const textarea = screen.getByRole("textbox");
    expect(textarea).toHaveAttribute("aria-labelledby", "bio-label");
    expect(screen.getAllByLabelText("Biography")).toContain(textarea);
    expect(document.getElementById("bio-label")).toHaveTextContent("Biography");
  });

  it("should keep aria-label as the accessible name when aria-labelledby is not provided", () => {
    render(
      <EditableTypography
        value="Erika Congreves"
        aria-label="Profile name"
        component={Text}
        typographyClassName="typography"
      />
    );

    fireEvent.click(screen.getByRole("button"));

    const input = screen.getByRole("textbox");
    expect(input).toHaveAttribute("aria-label", "Profile name");
    expect(input).not.toHaveAttribute("aria-labelledby");
  });
});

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

    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "新しい" } });

    fireEvent.keyDown(input, { key: "Enter", isComposing: true });

    expect(screen.getByRole("textbox")).toBeInTheDocument();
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

    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "中" } });

    fireEvent.keyDown(input, { key: "Escape", isComposing: true });

    expect(screen.getByRole("textbox")).toBeInTheDocument();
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
    expect(screen.getByRole("textbox").style.getPropertyValue("--input-width")).toBe("120px");
  });
});
