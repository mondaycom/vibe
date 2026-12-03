import { describe, it, expect } from "vitest";
import React from "react";
import { render } from "@testing-library/react";
import BreadcrumbsBar from "../BreadcrumbsBar";
import BreadcrumbItem from "../BreadcrumbItem/BreadcrumbItem";
import BreadcrumbMenu from "../BreadcrumbMenu/BreadcrumbMenu";
import BreadcrumbMenuItem from "../BreadcrumbMenu/BreadcrumbMenuItem/BreadcrumbMenuItem";
import { type BreadcrumbsBarSeparatorPlacement } from "../Breadcrumbs.types";

const renderBar = (separatorPlacement?: BreadcrumbsBarSeparatorPlacement) =>
  render(
    <BreadcrumbsBar type="navigation" separatorPlacement={separatorPlacement}>
      <BreadcrumbItem text="Workspace" />
      <BreadcrumbMenu>
        <BreadcrumbMenuItem title="Item 1" />
      </BreadcrumbMenu>
      <BreadcrumbItem text="Board" isCurrent />
    </BreadcrumbsBar>
  );

const childTagNames = (list: HTMLElement) => Array.from(list.children).map(child => child.tagName.toLowerCase());

const separatorListItems = (list: HTMLElement) =>
  Array.from(list.children).filter(child => child.getAttribute("aria-hidden") === "true");

describe("BreadcrumbsBar separatorPlacement", () => {
  it("renders the separator as a sibling of the breadcrumb list items by default", () => {
    const { getByRole } = renderBar();

    expect(childTagNames(getByRole("list"))).toEqual(["li", "svg", "li", "svg", "li"]);
  });

  it('renders the separator as a sibling of the breadcrumb list items when separatorPlacement is "list-sibling"', () => {
    const { getByRole } = renderBar("list-sibling");

    expect(childTagNames(getByRole("list"))).toEqual(["li", "svg", "li", "svg", "li"]);
  });

  it('wraps the separator in a list item when separatorPlacement is "list-item", so the list has only list-item children', () => {
    const { getByRole } = renderBar("list-item");

    expect(childTagNames(getByRole("list"))).toEqual(["li", "li", "li", "li", "li"]);
  });

  it('hides the separator list items from assistive technology when separatorPlacement is "list-item"', () => {
    const { getByRole } = renderBar("list-item");
    const list = getByRole("list");

    expect(separatorListItems(list)).toHaveLength(2);
    expect(list.children).toHaveLength(separatorListItems(list).length + 3);
  });

  it('keeps the separator icon rendered and styled when separatorPlacement is "list-item"', () => {
    const { getByRole } = renderBar("list-item");

    separatorListItems(getByRole("list")).forEach(separatorItem => {
      expect(separatorItem.querySelector("svg.separatorIcon")).toBeInTheDocument();
    });
  });
});
