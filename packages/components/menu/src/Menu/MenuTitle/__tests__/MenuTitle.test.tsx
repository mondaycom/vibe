import { describe, it, expect } from "vitest";
import React from "react";
import renderer from "react-test-renderer";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import MenuTitle from "../MenuTitle";
import Menu from "../../Menu/Menu";
import MenuItem from "../../MenuItem/MenuItem";

it("renders correctly with empty props", () => {
  const tree = renderer.create(<MenuTitle />).toJSON();
  expect(tree).toMatchSnapshot();
});

it("renders correctly with custom class name", () => {
  const tree = renderer.create(<MenuTitle className="dummy-class-name" />).toJSON();
  expect(tree).toMatchSnapshot();
});

it("renders correctly with caption", () => {
  const tree = renderer.create(<MenuTitle caption="my title" />).toJSON();
  expect(tree).toMatchSnapshot();
});

describe("markup semantics", () => {
  it("renders a div and a label when used outside a Menu", () => {
    render(<MenuTitle caption="my title" />);

    const title = screen.getByTestId("menu-title");
    expect(title.tagName).toBe("DIV");
    expect(title).not.toHaveAttribute("role");
    expect(screen.getByTestId("menu-title-caption").tagName).toBe("LABEL");
  });

  it("renders an li hidden from assistive technology with a span caption inside a Menu", () => {
    const { container } = render(
      <Menu>
        <MenuTitle caption="my title" />
        <MenuItem title="item 1" />
      </Menu>
    );

    const title = container.querySelector('ul > li[aria-hidden="true"]');
    expect(title).not.toBeNull();
    expect(title.querySelector("span")).toHaveTextContent("my title");
    expect(container.querySelector("label")).toBeNull();
  });

  it("makes the menu's ul contain only li children", () => {
    const { container } = render(
      <Menu>
        <MenuTitle caption="my title" />
        <MenuItem title="item 1" />
        <MenuItem title="item 2" />
      </Menu>
    );

    const children = Array.from(container.querySelector("ul").children);
    expect(children).toHaveLength(3);
    children.forEach(child => expect(child.tagName).toBe("LI"));
  });

  it("does not add the title to the menu's item count", () => {
    render(
      <Menu>
        <MenuTitle caption="my title" />
        <MenuItem title="item 1" />
        <MenuItem title="item 2" />
      </Menu>
    );

    expect(screen.getAllByRole("menuitem")).toHaveLength(2);
  });

  it("names the menu by a captioned title at the top", () => {
    render(
      <Menu>
        <MenuTitle caption="Summarize this update" />
        <MenuItem title="Short summary" />
      </Menu>
    );

    expect(screen.getByRole("menu", { name: "Summarize this update" })).not.toHaveAttribute("aria-label");
  });

  it("keeps the menu's own aria-label over a leading title", () => {
    render(
      <Menu aria-label="Board menu">
        <MenuTitle caption="Board actions" />
        <MenuItem title="Rename" />
      </Menu>
    );

    expect(screen.getByRole("menu", { name: "Board menu" })).not.toHaveAttribute("aria-labelledby");
  });

  it("keeps the default name when the title is not the first child", () => {
    render(
      <Menu>
        <MenuItem title="Rename" />
        <MenuTitle caption="Share" />
        <MenuItem title="Copy link" />
      </Menu>
    );

    expect(screen.getByRole("menu", { name: "Menu" })).toBeInTheDocument();
  });
});
