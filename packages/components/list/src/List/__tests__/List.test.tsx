import { describe, it, expect } from "vitest";
import React from "react";
import renderer from "react-test-renderer";
import { render } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import List from "../List";
import ListItem from "../../ListItem/ListItem";

describe("List", () => {
  it("renders correctly without props", () => {
    const tree = renderer.create(<List />).toJSON();
    expect(tree).toMatchSnapshot();
  });

  it("renders correctly with empty props", () => {
    const tree = renderer.create(<List>Something</List>).toJSON();
    expect(tree).toMatchSnapshot();
  });

  it("renders correctly with list items", () => {
    const tree = renderer
      .create(
        <List>
          <ListItem>1</ListItem>
          <ListItem>2</ListItem>
        </List>
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  describe("accessibility tests", () => {
    it("List should have role listbox", () => {
      const { getByRole } = render(
        <List>
          <ListItem>1</ListItem>
          <ListItem>2</ListItem>
        </List>
      );
      expect(getByRole("listbox")).toBeInTheDocument();
    });

    it("ListItem should have role option", () => {
      const { getAllByRole } = render(
        <List>
          <ListItem>1</ListItem>
          <ListItem>2</ListItem>
        </List>
      );
      expect(getAllByRole("option")).toHaveLength(2);
    });

    it("disabled ListItem should have aria-selected", () => {
      const { getByTestId } = render(
        <List>
          <ListItem data-testid="list-item-1" disabled>
            1
          </ListItem>
          <ListItem data-testid="list-item-2">1</ListItem>
        </List>
      );
      expect(getByTestId("list-item-1")).toHaveAttribute("aria-disabled", "true");
      expect(getByTestId("list-item-2")).toHaveAttribute("aria-disabled", "false");
    });

    it("selected ListItem should have aria-selected", () => {
      const { getByTestId } = render(
        <List>
          <ListItem data-testid="list-item-1" selected>
            1
          </ListItem>
          <ListItem data-testid="list-item-2">1</ListItem>
        </List>
      );
      expect(getByTestId("list-item-1")).toHaveAttribute("aria-selected", "true");
      expect(getByTestId("list-item-2")).not.toHaveAttribute("aria-selected");
    });

    it("List should have aria-activedescendant", () => {
      const { getByRole } = render(
        <List>
          <ListItem id="list-item-1">1</ListItem>
          <ListItem id="list-item-2" selected>
            2
          </ListItem>
        </List>
      );
      expect(getByRole("listbox")).toHaveAttribute("aria-activedescendant", "list-item-2");
    });

    it("List aria-activedescendant points at the first item id on mount", () => {
      const { getByRole } = render(
        <List id="list">
          <ListItem>1</ListItem>
          <ListItem>2</ListItem>
        </List>
      );
      expect(getByRole("listbox")).toHaveAttribute("aria-activedescendant", "list-item-0");
    });

    it("List aria-activedescendant", () => {
      const { getByRole } = render(
        <List id="list">
          <ListItem>1</ListItem>
          <ListItem>2</ListItem>
          <ListItem selected>3</ListItem>
        </List>
      );
      const list = getByRole("listbox");
      expect(list).toHaveAttribute("aria-activedescendant", "list-item-2");
      userEvent.tab();
      userEvent.keyboard("{arrowup}");
      expect(list).toHaveAttribute("aria-activedescendant", "list-item-1");
    });
  });

  describe("isLinkNavigable", () => {
    it("does not make link items focusable by default", () => {
      const { getByTestId } = render(
        <List role="navigation" component="nav">
          <ListItem data-testid="link-1" role="link" aria-label="First board">
            1
          </ListItem>
          <ListItem data-testid="link-2" role="link" aria-label="Second board">
            2
          </ListItem>
        </List>
      );
      expect(getByTestId("link-1")).toHaveAttribute("tabindex", "-1");
      expect(getByTestId("link-2")).toHaveAttribute("tabindex", "-1");
    });

    it("keeps link items in the roving tabindex when enabled", () => {
      const { getByTestId } = render(
        <List role="navigation" component="nav" isLinkNavigable>
          <ListItem data-testid="link-1" role="link" aria-label="First board">
            1
          </ListItem>
          <ListItem data-testid="link-2" role="link" aria-label="Second board">
            2
          </ListItem>
        </List>
      );
      expect(getByTestId("link-1")).toHaveAttribute("tabindex", "0");
      expect(getByTestId("link-2")).toHaveAttribute("tabindex", "-1");
    });

    it("moves focus between link items with arrow keys when enabled", () => {
      const { getByTestId } = render(
        <List id="list" role="navigation" component="nav" isLinkNavigable>
          <ListItem data-testid="link-1" role="link" aria-label="First board">
            1
          </ListItem>
          <ListItem data-testid="link-2" role="link" aria-label="Second board">
            2
          </ListItem>
        </List>
      );
      getByTestId("link-1").focus();
      userEvent.keyboard("{arrowdown}");
      expect(getByTestId("link-2")).toHaveFocus();
    });

    it("does not move focus between link items with arrow keys by default", () => {
      const { getByTestId } = render(
        <List id="list" role="navigation" component="nav">
          <ListItem data-testid="link-1" role="link" aria-label="First board">
            1
          </ListItem>
          <ListItem data-testid="link-2" role="link" aria-label="Second board">
            2
          </ListItem>
        </List>
      );
      getByTestId("link-1").focus();
      userEvent.keyboard("{arrowdown}");
      expect(getByTestId("link-2")).not.toHaveFocus();
    });

    it("preserves each item's own component when enabled", () => {
      const { getByTestId } = render(
        <List role="navigation" component="nav" isLinkNavigable>
          <ListItem data-testid="link-1" component="a" role="link" aria-label="First board">
            1
          </ListItem>
        </List>
      );
      expect(getByTestId("link-1").tagName).toBe("A");
    });

    it("overrides the item's component with the list-derived element by default", () => {
      const { getByTestId } = render(
        <List role="list" component="ul">
          <ListItem data-testid="item-1" component="a" role="listitem">
            1
          </ListItem>
        </List>
      );
      expect(getByTestId("item-1").tagName).toBe("LI");
    });

    it("omits aria-activedescendant when enabled", () => {
      const { getByRole } = render(
        <List role="navigation" component="nav" isLinkNavigable>
          <ListItem id="link-1" role="link" aria-label="First board">
            1
          </ListItem>
          <ListItem id="link-2" role="link" aria-label="Second board" selected>
            2
          </ListItem>
        </List>
      );
      expect(getByRole("navigation")).not.toHaveAttribute("aria-activedescendant");
    });
  });

  describe("custom roles", () => {
    it("List render with a custom role", () => {
      const { getByRole, getAllByRole } = render(
        <List role="list">
          <ListItem role="listitem">1</ListItem>
          <ListItem role="listitem">2</ListItem>
        </List>
      );
      expect(getByRole("list")).toBeInTheDocument();
      expect(getAllByRole("listitem")).toHaveLength(2);
    });

    it("selected ListItem should have aria-selected with custom roles", () => {
      const { getByTestId } = render(
        <List role="list">
          <ListItem data-testid="list-item-1" role="listitem" selected>
            1
          </ListItem>
          <ListItem data-testid="list-item-2" role="listitem">
            2
          </ListItem>
        </List>
      );
      expect(getByTestId("list-item-1")).toHaveAttribute("aria-selected", "true");
      expect(getByTestId("list-item-2")).not.toHaveAttribute("aria-selected");
    });

    it("List should have aria-activedescendant with custom roles", () => {
      const { getByRole } = render(
        <List role="list">
          <ListItem id="list-item-1" role="listitem">
            1
          </ListItem>
          <ListItem id="list-item-2" role="listitem" selected>
            2
          </ListItem>
        </List>
      );
      expect(getByRole("list")).toHaveAttribute("aria-activedescendant", "list-item-2");
    });

    it("List aria-activedescendant with custom roles", () => {
      const { getByRole } = render(
        <List id="list" role="list">
          <ListItem role="listitem">1</ListItem>
          <ListItem role="listitem">2</ListItem>
          <ListItem role="listitem" selected>
            3
          </ListItem>
        </List>
      );
      const list = getByRole("list");
      expect(list).toHaveAttribute("aria-activedescendant", "list-item-2");
      userEvent.tab();
      userEvent.keyboard("{arrowup}");
      expect(list).toHaveAttribute("aria-activedescendant", "list-item-1");
    });
  });
});
