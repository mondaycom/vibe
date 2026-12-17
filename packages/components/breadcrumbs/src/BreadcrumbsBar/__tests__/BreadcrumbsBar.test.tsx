import { describe, it, expect } from "vitest";
import React from "react";
import { render } from "@testing-library/react";
import BreadcrumbsBar from "../BreadcrumbsBar";
import BreadcrumbItem from "../BreadcrumbItem/BreadcrumbItem";
import BreadcrumbMenu from "../BreadcrumbMenu/BreadcrumbMenu";
import BreadcrumbMenuItem from "../BreadcrumbMenu/BreadcrumbMenuItem/BreadcrumbMenuItem";

const renderBar = () =>
  render(
    <BreadcrumbsBar type="navigation">
      <BreadcrumbItem text="Workspace" />
      <BreadcrumbMenu>
        <BreadcrumbMenuItem title="Item 1" />
      </BreadcrumbMenu>
      <BreadcrumbItem text="Board" isCurrent />
    </BreadcrumbsBar>
  );

describe("BreadcrumbsBar list structure", () => {
  it("renders only list items inside the list", () => {
    const { getByRole } = renderBar();
    const tagNames = Array.from(getByRole("list").children).map(child => child.tagName.toLowerCase());

    expect(tagNames).toEqual(["li", "li", "li", "li", "li"]);
  });

  it("exposes one list item per breadcrumb", () => {
    const { getAllByRole } = renderBar();

    expect(getAllByRole("listitem")).toHaveLength(3);
  });

  it("hides the separator list items from assistive technology", () => {
    const { getByRole } = renderBar();
    const separators = Array.from(getByRole("list").children).filter(
      child => child.getAttribute("aria-hidden") === "true"
    );

    expect(separators).toHaveLength(2);
    separators.forEach(separator => expect(separator.querySelector("svg")).toBeInTheDocument());
  });
});
