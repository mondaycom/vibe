import { describe, it, expect } from "vitest";
import React from "react";
import { render } from "@testing-library/react";
import "@testing-library/jest-dom";
import MenuDivider from "../MenuDivider";
import Menu from "../../Menu/Menu";
import MenuItem from "../../MenuItem/MenuItem";

describe("<MenuDivider />", () => {
  it("should render a bare div when used outside a Menu", () => {
    const { container } = render(<MenuDivider />);

    expect(container.querySelector("li")).toBeNull();
    expect(container.firstElementChild?.tagName).toBe("DIV");
  });

  it("should make every child of Menu's ul an li", () => {
    const { container } = render(
      <Menu>
        <MenuItem title="item 1" />
        <MenuDivider />
        <MenuItem title="item 2" />
      </Menu>
    );

    const menu = container.querySelector('ul[role="menu"]');
    const childTags = Array.from(menu?.children ?? []).map(child => child.tagName);
    expect(childTags).toEqual(["LI", "LI", "LI"]);
  });

  it("should keep the divider out of the menu's item count inside a Menu", () => {
    const { container, getAllByRole } = render(
      <Menu>
        <MenuItem title="item 1" />
        <MenuDivider />
        <MenuItem title="item 2" />
      </Menu>
    );

    expect(container.querySelector('ul[role="menu"] > li[role="presentation"]')).not.toBeNull();
    expect(getAllByRole("menuitem")).toHaveLength(2);
  });
});
