import { describe, it, expect } from "vitest";
import React from "react";
import { render, screen } from "@testing-library/react";
import FieldLabel from "../FieldLabel";

describe("FieldLabel", () => {
  it("should not render empty id or for attributes by default", () => {
    render(<FieldLabel labelText="Name" />);
    const label = screen.getByText("Name");
    expect(label).not.toHaveAttribute("id");
    expect(label).not.toHaveAttribute("for");
  });

  it("should not render an empty id on the icon when labelFor is not provided", () => {
    const { container } = render(<FieldLabel labelText="Name" icon="fa fa-star" />);
    expect(container.querySelector("[id]")).toBeNull();
  });

  it("should render the provided id and associate the label with labelFor", () => {
    render(
      <>
        <FieldLabel labelText="Name" id="name-label" labelFor="name-input" />
        <input id="name-input" />
      </>
    );
    const label = screen.getByText("Name");
    expect(label).toHaveAttribute("id", "name-label");
    expect(label).toHaveAttribute("for", "name-input");
    expect(screen.getByLabelText("Name")).toHaveAttribute("id", "name-input");
  });

  it("should fall back to htmlFor when labelFor is not provided", () => {
    render(<FieldLabel labelText="Name" htmlFor="other-input" />);
    expect(screen.getByText("Name")).toHaveAttribute("for", "other-input");
  });
});
