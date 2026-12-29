import { describe, it, expect } from "vitest";
import React from "react";
import { render } from "@testing-library/react";
import Checkbox from "../Checkbox";

describe("Checkbox label wrapping", () => {
  it("should allow the label to wrap by default", () => {
    const { getByText } = render(<Checkbox label="A long wrapping label" />);
    expect(getByText("A long wrapping label").className).not.toMatch(/singleLineEllipsis/);
  });

  it("should truncate the label when labelEllipsis is true", () => {
    const { getByText } = render(<Checkbox label="A long wrapping label" labelEllipsis />);
    expect(getByText("A long wrapping label").className).toMatch(/singleLineEllipsis/);
  });

  it("should allow the label to wrap by default with separateLabel", () => {
    const { getByText } = render(<Checkbox id="cb-wrap" label="A long wrapping label" separateLabel />);
    expect(getByText("A long wrapping label").className).not.toMatch(/singleLineEllipsis/);
  });
});
