import { vi, beforeEach, describe, it, expect, type Mock } from "vitest";
import React from "react";
import renderer from "react-test-renderer";
import { fireEvent, render } from "@testing-library/react";
import ListItem from "../ListItem";

it("renders correctly with empty props", () => {
  const tree = renderer.create(<ListItem data-testid="list-item" />).toJSON();
  expect(tree).toMatchSnapshot();
});

it("renders correctly with selected", () => {
  const tree = renderer.create(<ListItem data-testid="list-item" selected />).toJSON();
  expect(tree).toMatchSnapshot();
});

it("renders correctly with disabled", () => {
  const tree = renderer.create(<ListItem data-testid="list-item" disabled />).toJSON();
  expect(tree).toMatchSnapshot();
});

it("renders correctly with size", () => {
  const tree = renderer.create(<ListItem data-testid="list-item" size="large" />).toJSON();
  expect(tree).toMatchSnapshot();
});

it("renders correctly with selected and disabled", () => {
  const tree = renderer.create(<ListItem data-testid="list-item" selected disabled />).toJSON();
  expect(tree).toMatchSnapshot();
});

describe("accessible name", () => {
  it("exposes aria-label on the item", () => {
    const { getByTestId } = render(
      <ListItem data-testid="list-item" aria-label="First board">
        <span aria-hidden="true">icon</span>
      </ListItem>
    );
    expect(getByTestId("list-item")).toHaveAttribute("aria-label", "First board");
  });

  it("exposes aria-labelledby on the item", () => {
    const { getByTestId } = render(
      <>
        <span id="label-1">First board</span>
        <ListItem data-testid="list-item" aria-labelledby="label-1">
          <span aria-hidden="true">icon</span>
        </ListItem>
      </>
    );
    expect(getByTestId("list-item")).toHaveAttribute("aria-labelledby", "label-1");
  });

  it("sets no labelling attributes when none are provided", () => {
    const { getByTestId } = render(<ListItem data-testid="list-item">My item</ListItem>);
    const element = getByTestId("list-item");
    expect(element).not.toHaveAttribute("aria-label");
    expect(element).not.toHaveAttribute("aria-labelledby");
  });
});

describe("BDD List Item", () => {
  let onClick: Mock;
  const itemText = "My item";
  beforeEach(() => {
    onClick = vi.fn();
  });
  it("should call onClick", () => {
    const { getByText } = render(
      <ListItem data-testid="list-item" onClick={onClick}>
        {itemText}
      </ListItem>
    );
    const element = getByText(itemText);
    fireEvent.click(element);
    expect(onClick.mock.calls.length).toBe(1);
  });

  it("should call on key down (Enter)", () => {
    const { getByText } = render(
      <ListItem data-testid="list-item" onClick={onClick}>
        {itemText}
      </ListItem>
    );
    const element = getByText(itemText);
    fireEvent.keyDown(element, { key: "Enter", code: "Enter", charCode: "13" });
    expect(onClick.mock.calls.length).toBe(1);
  });

  it("should call on key down (Space)", () => {
    const { getByText } = render(
      <ListItem data-testid="list-item" onClick={onClick}>
        {itemText}
      </ListItem>
    );
    const element = getByText(itemText);
    fireEvent.keyDown(element, { key: " ", code: "Space", charCode: "32" });
    expect(onClick.mock.calls.length).toBe(1);
  });

  it("should not call onClick if disabled", () => {
    const { getByText } = render(
      <ListItem data-testid="list-item" disabled onClick={onClick}>
        {itemText}
      </ListItem>
    );
    const element = getByText(itemText);
    fireEvent.click(element);
    expect(onClick.mock.calls.length).toBe(0);
  });
});
