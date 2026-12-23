import { afterEach, describe, it, expect } from "vitest";
import React from "react";
import { fireEvent, render, cleanup, screen } from "@testing-library/react";
import EditableTypography from "../EditableTypography";
import { Text } from "@vibe/typography";

describe("EditableTypography - Space key", () => {
  afterEach(() => {
    cleanup();
  });

  it("should not prevent Space typed into the edit-mode input", () => {
    render(<EditableTypography value="Editable text" component={Text} />);
    fireEvent.click(screen.getByRole("button"));

    const input = screen.getByRole("textbox");
    expect(fireEvent.keyDown(input, { key: " " })).toBe(true);
    expect(screen.getByRole("textbox")).toBeInTheDocument();
  });

  it("should still enter edit mode on Space pressed on the focusable text", () => {
    render(<EditableTypography value="Editable text" component={Text} />);
    const text = screen.getByText("Editable text");

    expect(fireEvent.keyDown(text, { key: " " })).toBe(false);
    expect(screen.getByRole("textbox")).toBeInTheDocument();
  });
});
