import { describe, it, expect } from "vitest";
import React from "react";
import renderer from "react-test-renderer";
import { render, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import List from "../../List/List";
import ListItem from "../../ListItem/ListItem";
import ListGroup from "../ListGroup";

const renderGroupedList = (props: Partial<React.ComponentProps<typeof List>> = {}, selectedIndex?: number) =>
  render(
    <List id="list" aria-label="Workspaces" {...props}>
      <ListItem selected={selectedIndex === 0}>Main workspace</ListItem>
      <ListGroup title="My workspaces">
        <ListItem selected={selectedIndex === 1}>Marketing</ListItem>
        <ListItem selected={selectedIndex === 2}>Sales</ListItem>
      </ListGroup>
      <ListGroup title="Shared with me">
        <ListItem selected={selectedIndex === 3}>Design</ListItem>
      </ListGroup>
    </List>
  );

describe("ListGroup", () => {
  it("renders correctly inside a list", () => {
    const tree = renderer
      .create(
        <List id="list">
          <ListGroup title="Group">
            <ListItem>1</ListItem>
          </ListGroup>
        </List>
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  it("renders one listbox whose groups are named by their titles", () => {
    const { getAllByRole, getByRole } = renderGroupedList();
    expect(getAllByRole("listbox")).toHaveLength(1);
    const group = getByRole("group", { name: "My workspaces" });
    expect(
      within(group)
        .getAllByRole("option")
        .map(option => option.textContent)
    ).toEqual(["Marketing", "Sales"]);
    expect(getByRole("group", { name: "Shared with me" })).toBeInTheDocument();
  });

  it("has no axe violations", async () => {
    const { container } = renderGroupedList();
    expect((await axe(container)).violations).toEqual([]);
  });

  it("keeps the group title out of the tab order and exposes only options as focusable", () => {
    const { getByText, container } = renderGroupedList();
    expect(getByText("My workspaces")).not.toHaveAttribute("tabindex");
    const tabStops = container.querySelectorAll('[tabindex="0"]');
    expect(tabStops).toHaveLength(1);
    expect(tabStops[0]).toHaveAttribute("role", "option");
  });

  it("gives grouped items ids from one flat sequence", () => {
    const { getAllByRole } = renderGroupedList();
    expect(getAllByRole("option").map(option => option.id)).toEqual([
      "list-item-0",
      "list-item-1",
      "list-item-2",
      "list-item-3"
    ]);
  });

  it("moves focus with arrow keys across group boundaries", () => {
    const { getByText, getByRole } = renderGroupedList();
    const listbox = getByRole("listbox");
    userEvent.tab();
    expect(getByText("Main workspace")).toHaveFocus();
    userEvent.keyboard("{arrowdown}");
    expect(getByText("Marketing")).toHaveFocus();
    userEvent.keyboard("{arrowdown}");
    userEvent.keyboard("{arrowdown}");
    expect(getByText("Design")).toHaveFocus();
    expect(listbox).toHaveAttribute("aria-activedescendant", "list-item-3");
    userEvent.keyboard("{arrowup}");
    userEvent.keyboard("{arrowup}");
    userEvent.keyboard("{arrowup}");
    expect(getByText("Main workspace")).toHaveFocus();
    expect(listbox).toHaveAttribute("aria-activedescendant", "list-item-0");
  });

  it("starts the roving tab stop on a selected item inside a group", () => {
    const { getByText, getByRole } = renderGroupedList({}, 2);
    expect(getByRole("listbox")).toHaveAttribute("aria-activedescendant", "list-item-2");
    expect(getByText("Sales")).toHaveAttribute("tabindex", "0");
    expect(getByText("Sales")).toHaveAttribute("aria-selected", "true");
    userEvent.tab();
    expect(getByText("Sales")).toHaveFocus();
  });

  it("renders the group as a ul inside a presentational li when the list is a ul", () => {
    const { getByRole } = renderGroupedList();
    const group = getByRole("group", { name: "My workspaces" });
    expect(group.tagName).toBe("UL");
    expect(group.parentElement.tagName).toBe("LI");
    expect(group.parentElement).toHaveAttribute("role", "none");
    expect(within(group).getAllByRole("option")[0].tagName).toBe("LI");
    expect(within(group).getAllByRole("option")[0].parentElement).toBe(group);
  });

  it("renders the group as a div when the list is a div", () => {
    const { getByRole } = renderGroupedList({ component: "div" });
    const group = getByRole("group", { name: "My workspaces" });
    expect(group.tagName).toBe("DIV");
    expect(within(group).getAllByRole("option")[0].parentElement).toBe(group);
  });

  it("keeps a consumer-provided group id", () => {
    const { getByRole } = render(
      <List id="list">
        <ListGroup id="custom" title="Group">
          <ListItem>1</ListItem>
        </ListGroup>
      </List>
    );
    expect(getByRole("group", { name: "Group" })).toHaveAttribute("id", "custom");
    expect(getByRole("group", { name: "Group" })).toHaveAttribute("aria-labelledby", "custom-title");
  });
});
