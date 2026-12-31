import { vi, beforeEach, afterEach, describe, it, expect } from "vitest";
import React from "react";
import renderer from "react-test-renderer";
import { cleanup, fireEvent, render } from "@testing-library/react";
import { act } from "@testing-library/react-hooks";
import Menu from "../Menu";
import MenuItem from "../../MenuItem/MenuItem";
import MenuTitle from "../../MenuTitle/MenuTitle";
import MenuDivider from "../../MenuDivider/MenuDivider";
import { Divider } from "@vibe/divider";
import { mockRequestAnimationFrame, restoreRequestAnimationFrameMock } from "@vibe/shared";

describe("Snapshots", () => {
  beforeEach(() => {
    mockRequestAnimationFrame();
  });

  afterEach(() => {
    restoreRequestAnimationFrameMock();
  });

  it("renders correctly with empty props", () => {
    const tree = renderer.create(<Menu />).toJSON();
    expect(tree).toMatchSnapshot();
  });

  it("renders correctly with custom class name", () => {
    const tree = renderer.create(<Menu className="dummy-class-name" />).toJSON();
    expect(tree).toMatchSnapshot();
  });

  it("renders correctly with children", () => {
    const tree = renderer
      .create(
        <Menu className="dummy-class-name" focusItemIndexOnMount={0}>
          <MenuTitle caption="my title" />
          <MenuItem title="item 1" />
          <Divider />
          <MenuItem title="item 2" />
        </Menu>
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });
});

vi.useFakeTimers();
const menuTitleCaption = "Title";
const menuItem1Name = "My item 1";
const menuItem1Id = "menu-item-1";
const menuItem1OnClickMock = vi.fn();
const menuItem2OnClickMock = vi.fn();
const menuItem2Name = "My item 2";
const menuItem2Id = "menu-item-2";

const renderComponent = ({ ...props } = {}) => {
  return render(
    <Menu {...props} aria-label="menu">
      <MenuTitle caption={menuTitleCaption} />
      <MenuItem title={menuItem1Name} onClick={menuItem1OnClickMock} id={menuItem1Id} />
      <Divider />
      <MenuItem title={menuItem2Name} onClick={menuItem2OnClickMock} id={menuItem2Id} />
    </Menu>
  );
};

describe.skip("<Menu />", () => {
  afterEach(() => {
    cleanup();
  });

  it("calls onClick only for the selected menu item when using the mouse", () => {
    const menuComponent = renderComponent();

    const menuItem = menuComponent.getByText(menuItem1Name);

    act(() => {
      fireEvent.mouseOver(menuItem);
      vi.advanceTimersByTime(1000);
      fireEvent.click(menuItem);
    });

    vi.advanceTimersByTime(1000);
    expect(menuItem1OnClickMock.mock.calls.length).toBe(1);
    expect(menuItem2OnClickMock.mock.calls.length).toBe(0);
  });

  it("calls onClick only for the selected menu item when using the enter", () => {
    const menuComponent = renderComponent();
    const menuItem = menuComponent.getByText(menuItem1Name);

    act(() => {
      fireEvent.mouseOver(menuItem);
      vi.advanceTimersByTime(1000);
      fireEvent.keyUp(menuItem, { key: "Enter" });
    });

    vi.advanceTimersByTime(1000);
    expect(menuItem1OnClickMock.mock.calls.length).toBe(1);
    expect(menuItem2OnClickMock.mock.calls.length).toBe(0);
  });

  it("calls onClick only for the selected menu item when using keyboard", () => {
    const menuComponent = renderComponent();
    const menuElement = menuComponent.getByLabelText("menu");

    act(() => {
      fireEvent.keyUp(menuElement, { key: "ArrowDown" });
      vi.advanceTimersByTime(1000);
      fireEvent.keyUp(menuElement, { key: "Enter" });
    });

    vi.advanceTimersByTime(1000);
    expect(menuItem1OnClickMock.mock.calls.length).toBe(1);
    expect(menuItem2OnClickMock.mock.calls.length).toBe(0);
  });

  it("menu has correct active-descendant when item is active", () => {
    const menuComponent = renderComponent();
    expect(menuComponent).not.toHaveAttribute("aria-activedescendant");

    const menuItem = menuComponent.getByText(menuItem1Name);

    act(() => {
      fireEvent.mouseOver(menuItem);
      vi.advanceTimersByTime(1000);
      fireEvent.click(menuItem);
    });

    vi.advanceTimersByTime(1000);
    expect(menuComponent).toHaveAttribute("aria-activedescendant", menuItem1Id);
  });
});

describe("Non-item children", () => {
  it("wraps titles and dividers in li elements so the menu's ul only contains list items", () => {
    const { container } = render(
      <Menu aria-label="Board menu">
        <MenuTitle caption="Board actions" />
        <MenuItem title="Rename" />
        <MenuDivider />
        <MenuTitle caption="Share" />
        <MenuItem title="Copy link" />
      </Menu>
    );

    const children = Array.from(container.querySelector("ul").children);
    expect(children.map(child => child.tagName)).toEqual(["LI", "LI", "LI", "LI", "LI"]);
    expect(children.map(child => child.getAttribute("role"))).toEqual(["none", "menuitem", "none", "none", "menuitem"]);
  });

  it("leaves titles and dividers unchanged inside their wrapper", () => {
    const { getByText } = render(
      <Menu>
        <MenuItem title="Rename" />
        <MenuDivider />
        <MenuTitle caption="Share" />
        <MenuItem title="Copy link" />
      </Menu>
    );

    const caption = getByText("Share");
    expect(caption.tagName).toBe("LABEL");
    expect(caption.parentElement.tagName).toBe("DIV");
    expect(caption.parentElement.parentElement.tagName).toBe("LI");
  });

  it("names the menu by a captioned title at the top and hides that title", () => {
    const { getByRole, getByText } = render(
      <Menu>
        <MenuTitle caption="Summarize this update" />
        <MenuItem title="Short summary" />
        <MenuItem title="Detailed summary" />
      </Menu>
    );

    const menu = getByRole("menu", { name: "Summarize this update" });
    expect(menu).not.toHaveAttribute("aria-label");
    expect(getByText("Summarize this update").closest("li")).toHaveAttribute("aria-hidden", "true");
  });

  it("hides titles further down and reads each one with the first item of its section", () => {
    const { getByRole, getByText } = render(
      <Menu>
        <MenuTitle caption="Board actions" />
        <MenuItem title="Rename" />
        <MenuItem title="Duplicate" />
        <MenuDivider />
        <MenuTitle caption="Share" />
        <MenuItem title="Copy link" />
        <MenuItem title="Invite" />
      </Menu>
    );

    expect(getByText("Share").closest("li")).toHaveAttribute("aria-hidden", "true");
    expect(getByRole("menuitem", { name: "Copy link" })).toHaveAccessibleDescription("Share");
    expect(getByRole("menuitem", { name: "Invite" })).not.toHaveAttribute("aria-describedby");
    expect(getByRole("menuitem", { name: "Rename" })).not.toHaveAttribute("aria-describedby");
  });

  it("keeps the menu's own aria-label and reads a leading title with the first item", () => {
    const { getByRole, getByText } = render(
      <Menu aria-label="Board menu">
        <MenuTitle caption="Board actions" />
        <MenuItem title="Rename" />
      </Menu>
    );

    expect(getByRole("menu", { name: "Board menu" })).not.toHaveAttribute("aria-labelledby");
    expect(getByText("Board actions").closest("li")).toHaveAttribute("aria-hidden", "true");
    expect(getByRole("menuitem", { name: "Rename" })).toHaveAccessibleDescription("Board actions");
  });

  it("keeps an item's own description next to its section title", () => {
    const { getByRole } = render(
      <>
        <span id="rename-hint">Opens an editor</span>
        <Menu aria-label="Board menu">
          <MenuTitle caption="Board actions" />
          <MenuItem title="Rename" aria-describedby="rename-hint" />
        </Menu>
      </>
    );

    expect(getByRole("menuitem", { name: "Rename" })).toHaveAccessibleDescription("Opens an editor Board actions");
  });

  it("counts only the items as menu items", () => {
    const { getAllByRole, queryAllByRole } = render(
      <Menu aria-label="Board menu">
        <MenuTitle caption="Board actions" />
        <MenuItem title="Rename" />
        <MenuDivider />
        <MenuTitle caption="Share" />
        <MenuItem title="Copy link" />
      </Menu>
    );

    expect(getAllByRole("menuitem")).toHaveLength(2);
    expect(queryAllByRole("listitem", { hidden: true })).toHaveLength(0);
  });

  it("keeps the default name when the menu doesn't start with a captioned title", () => {
    const { getByRole } = render(
      <Menu>
        <MenuItem title="Rename" />
        <MenuTitle caption="Share" />
        <MenuItem title="Copy link" />
      </Menu>
    );

    expect(getByRole("menu", { name: "Menu" })).toBeInTheDocument();
  });

  it("keeps keyboard navigation on the items", () => {
    const { getByRole } = render(
      <Menu>
        <MenuTitle caption="Summarize this update" />
        <MenuItem title="Short summary" />
        <MenuDivider />
        <MenuItem title="Detailed summary" />
      </Menu>
    );

    const menu = getByRole("menu");
    act(() => {
      fireEvent.keyDown(menu, { key: "ArrowDown" });
    });
    expect(menu).toHaveAttribute("aria-activedescendant", getByRole("menuitem", { name: "Short summary" }).id);
    act(() => {
      fireEvent.keyDown(menu, { key: "ArrowDown" });
    });
    expect(menu).toHaveAttribute("aria-activedescendant", getByRole("menuitem", { name: "Detailed summary" }).id);
  });
});
