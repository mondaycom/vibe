import { describe, it, expect } from "vitest";
import React from "react";
import renderer from "react-test-renderer";
import { render, screen } from "@testing-library/react";
import DialogContentContainer from "../DialogContentContainer";

it("renders correctly with empty props", () => {
  const tree = renderer.create(<DialogContentContainer />).toJSON();
  expect(tree).toMatchSnapshot();
});

it("renders correctly with data-testid", () => {
  const tree = renderer.create(<DialogContentContainer data-testid="test" />).toJSON();
  expect(tree).toMatchSnapshot();
});

describe("a11y", () => {
  it("omits aria-labelledby and aria-describedby when they are not provided", () => {
    render(<DialogContentContainer data-testid="container" />);

    const container = screen.getByTestId("container");
    expect(container).not.toHaveAttribute("aria-labelledby");
    expect(container).not.toHaveAttribute("aria-describedby");
  });

  it("applies aria-labelledby and aria-describedby when they are provided", () => {
    render(<DialogContentContainer data-testid="container" aria-labelledby="title-id" aria-describedby="desc-id" />);

    const container = screen.getByTestId("container");
    expect(container).toHaveAttribute("aria-labelledby", "title-id");
    expect(container).toHaveAttribute("aria-describedby", "desc-id");
  });
});
