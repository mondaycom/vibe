import { describe, it, expect, vi } from "vitest";
import React, { type CSSProperties } from "react";
import { render, screen } from "@testing-library/react";
import VirtualizedList from "../VirtualizedList";
import { type VirtualizedListItem } from "../VirtualizedList.types";

// jsdom reports a zero-sized container, so the real AutoSizer bails out before rendering
// react-window at all — and with it the items container under test.
vi.mock("react-virtualized-auto-sizer", () => ({
  default: ({ children }: { children: (size: { height: number; width: number }) => React.ReactNode }) => (
    <div>{children({ height: 300, width: 200 })}</div>
  )
}));

const items: VirtualizedListItem[] = [
  { id: "a", value: "Item A", height: 30 },
  { id: "b", value: "Item B", height: 30 }
];

const itemRenderer = (item: VirtualizedListItem, index: number, style: CSSProperties) => (
  <div key={item.id} style={style} role="listitem">
    {item.value as React.ReactNode}
  </div>
);

const renderList = (props: Partial<React.ComponentProps<typeof VirtualizedList>> = {}) =>
  render(<VirtualizedList items={items} itemRenderer={itemRenderer} getItemSize={item => item.height} {...props} />);

describe("VirtualizedList a11y roleTarget", () => {
  it("applies role and aria-label to the outer wrapper by default", () => {
    renderList({ role: "list", "aria-label": "People" });

    const list = screen.getByRole("list", { name: "People" });
    expect(list).toHaveAttribute("data-testid", "virtualized-list");
  });

  it("moves role and aria-label onto the items container when roleTarget is itemsContainer", () => {
    renderList({ role: "list", "aria-label": "People", roleTarget: "itemsContainer" });

    const list = screen.getByRole("list", { name: "People" });
    expect(list).not.toHaveAttribute("data-testid", "virtualized-list");
    expect(screen.getByTestId("virtualized-list")).not.toHaveAttribute("role");
  });

  it("makes every rendered item a direct child of the element carrying the list role", () => {
    renderList({ role: "list", "aria-label": "People", roleTarget: "itemsContainer" });

    const list = screen.getByRole("list", { name: "People" });
    const renderedItems = screen.getAllByRole("listitem");

    expect(renderedItems).toHaveLength(items.length);
    renderedItems.forEach(item => expect(item.parentElement).toBe(list));
  });

  it("keeps the items container sized by react-window so virtualization still works", () => {
    renderList({ role: "list", roleTarget: "itemsContainer" });

    const list = screen.getByRole("list");
    expect(list.style.height).toBe("60px");
  });

  it("does not add a role to the items container when no role is provided", () => {
    renderList({ roleTarget: "itemsContainer" });

    expect(screen.queryByRole("list")).not.toBeInTheDocument();
  });

  it("keeps the rendered items mounted when the aria-label changes", () => {
    const props = { items, itemRenderer, getItemSize: (item: VirtualizedListItem) => item.height as number };
    const { rerender } = render(
      <VirtualizedList {...props} role="list" aria-label="Results (2)" roleTarget="itemsContainer" />
    );
    const firstItem = screen.getAllByRole("listitem")[0];

    rerender(<VirtualizedList {...props} role="list" aria-label="Results (3)" roleTarget="itemsContainer" />);

    expect(screen.getByRole("list", { name: "Results (3)" })).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")[0]).toBe(firstItem);
  });
});
