import { describe, it, expect } from "vitest";
import React from "react";
import { render } from "@testing-library/react";
import BreadcrumbsBar from "../BreadcrumbsBar";
import BreadcrumbItem from "../BreadcrumbItem/BreadcrumbItem";

describe("BreadcrumbsBar accessible name", () => {
  it("falls back to the default 'Breadcrumb' name when no name is provided", () => {
    const { getByRole } = render(
      <BreadcrumbsBar>
        <BreadcrumbItem text="Workspace" />
      </BreadcrumbsBar>
    );

    const nav = getByRole("navigation");

    expect(nav.getAttribute("aria-label")).toBe("Breadcrumb");
    expect(nav.hasAttribute("aria-labelledby")).toBe(false);
  });

  it("uses a consumer provided aria-label", () => {
    const { getByRole } = render(
      <BreadcrumbsBar aria-label="Search results breadcrumb">
        <BreadcrumbItem text="Workspace" />
      </BreadcrumbsBar>
    );

    expect(getByRole("navigation").getAttribute("aria-label")).toBe("Search results breadcrumb");
  });

  it("drops the default aria-label when only aria-labelledby is provided", () => {
    const { getByRole } = render(
      <>
        <h2 id="header-breadcrumb-heading">Header navigation</h2>
        <BreadcrumbsBar aria-labelledby="header-breadcrumb-heading">
          <BreadcrumbItem text="Workspace" />
        </BreadcrumbsBar>
      </>
    );

    const nav = getByRole("navigation");

    expect(nav.hasAttribute("aria-label")).toBe(false);
    expect(nav.getAttribute("aria-labelledby")).toBe("header-breadcrumb-heading");
  });

  it("gives each bar a distinct name when several are rendered on the same page", () => {
    const { getAllByRole } = render(
      <>
        <BreadcrumbsBar aria-label="Search results breadcrumb">
          <BreadcrumbItem text="Workspace" />
        </BreadcrumbsBar>
        <BreadcrumbsBar aria-label="Header breadcrumb">
          <BreadcrumbItem text="Board" />
        </BreadcrumbsBar>
      </>
    );

    const names = getAllByRole("navigation").map(nav => nav.getAttribute("aria-label"));

    expect(names).toEqual(["Search results breadcrumb", "Header breadcrumb"]);
    expect(new Set(names).size).toBe(names.length);
  });
});
