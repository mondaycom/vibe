import { describe, it, expect } from "vitest";
import React from "react";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "jest-axe";
import { BaseList } from "../../BaseList";
import BaseItem from "../../BaseItem/BaseItem";
import BaseListGroup from "../BaseListGroup";

function renderGroupedList(props: { as?: "ul" | "div"; selectedLabel?: string } = {}) {
  const item = (label: string) => <BaseItem item={{ label, value: label }} selected={props.selectedLabel === label} />;
  return render(
    <BaseList id="test-list" aria-label="Workspaces" as={props.as}>
      {item("Main workspace")}
      <BaseListGroup title="My workspaces">
        {item("Marketing")}
        {item("Sales")}
      </BaseListGroup>
      <BaseListGroup title="Shared with me">{item("Design")}</BaseListGroup>
    </BaseList>
  );
}

describe("BaseListGroup", () => {
  it("renders one listbox whose groups are named by their titles", () => {
    renderGroupedList();
    expect(screen.getAllByRole("listbox")).toHaveLength(1);
    const group = screen.getByRole("group", { name: "My workspaces" });
    expect(within(group).getAllByRole("option")).toHaveLength(2);
    expect(screen.getByRole("group", { name: "Shared with me" })).toBeInTheDocument();
  });

  it("has no axe violations", async () => {
    const { container } = renderGroupedList();
    expect((await axe(container)).violations).toEqual([]);
  });

  it("gives grouped items ids from one flat sequence and a single tab stop", () => {
    const { container } = renderGroupedList();
    expect(screen.getAllByRole("option").map(option => option.id)).toEqual([
      "test-list-item-0",
      "test-list-item-1",
      "test-list-item-2",
      "test-list-item-3"
    ]);
    expect(container.querySelectorAll('[tabindex="0"]')).toHaveLength(1);
    expect(screen.getByText("My workspaces")).not.toHaveAttribute("tabindex");
  });

  it("moves focus with arrow keys, Home and End across group boundaries", async () => {
    renderGroupedList();
    const listbox = screen.getByRole("listbox");
    await userEvent.tab();
    expect(screen.getByRole("option", { name: "Main workspace" })).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    expect(screen.getByRole("option", { name: "Marketing" })).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}{ArrowDown}");
    expect(screen.getByRole("option", { name: "Design" })).toHaveFocus();
    expect(listbox).toHaveAttribute("aria-activedescendant", "test-list-item-3");
    await userEvent.keyboard("{Home}");
    expect(screen.getByRole("option", { name: "Main workspace" })).toHaveFocus();
    await userEvent.keyboard("{End}");
    expect(screen.getByRole("option", { name: "Design" })).toHaveFocus();
    await userEvent.keyboard("{ArrowDown}");
    expect(screen.getByRole("option", { name: "Main workspace" })).toHaveFocus();
  });

  it("starts the roving tab stop on a selected item inside a group", () => {
    renderGroupedList({ selectedLabel: "Sales" });
    expect(screen.getByRole("listbox")).toHaveAttribute("aria-activedescendant", "test-list-item-2");
    expect(screen.getByRole("option", { name: "Sales" })).toHaveAttribute("tabindex", "0");
  });

  it("renders a ul group in a presentational li for a ul list, and a div group for a div list", () => {
    const { unmount } = renderGroupedList();
    const ulGroup = screen.getByRole("group", { name: "My workspaces" });
    expect(ulGroup.tagName).toBe("UL");
    expect(ulGroup.parentElement).toHaveAttribute("role", "none");
    expect(within(ulGroup).getAllByRole("option")[0].parentElement).toBe(ulGroup);
    unmount();

    renderGroupedList({ as: "div" });
    const divGroup = screen.getByRole("group", { name: "My workspaces" });
    expect(divGroup.tagName).toBe("DIV");
    expect(within(divGroup).getAllByRole("option")[0].parentElement).toBe(divGroup);
  });
});
