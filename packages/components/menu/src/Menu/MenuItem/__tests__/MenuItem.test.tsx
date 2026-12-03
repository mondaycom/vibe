import { vi, describe, it, expect } from "vitest";
import React from "react";
import { render, waitFor, fireEvent, act, within } from "@testing-library/react";
import MenuItem from "../MenuItem";
import Menu from "../../Menu/Menu";
import { Label } from "@vibe/label";

const title = "Menu Item";

describe("<MenuItem />", () => {
  it("should be able to render menu item text", async () => {
    const { getAllByText } = render(<MenuItem title={title} />);
    const menuItemElement = getAllByText(title);
    await waitFor(() => expect(menuItemElement).toBeTruthy());
  });

  it("should not show subMenu when MenuItem is disabled", () => {
    const { queryByText } = render(
      <MenuItem disabled index={0} activeItemIndex={0} title="Main Item" isParentMenuVisible hasOpenSubMenu>
        <Menu>
          <MenuItem title="Sub Item" />
        </Menu>
      </MenuItem>
    );

    expect(queryByText("Sub Item")).toBeFalsy();
  });

  it("should open the submenu on correct position when submenuPosition is left", async () => {
    const title = "Main Item";
    const submenuTitle = "Sub Item";

    const { queryByText, container } = render(
      <MenuItem index={0} activeItemIndex={0} title={title} isParentMenuVisible submenuPosition="left" hasOpenSubMenu>
        <Menu>
          <MenuItem title={submenuTitle} />
        </Menu>
      </MenuItem>
    );
    const menuItemElement = queryByText(title);
    await act(async () => {
      fireEvent.mouseEnter(menuItemElement);
    });

    await waitFor(() => {
      const subMenuElement = container.querySelector("[data-popper-placement]");
      expect(subMenuElement).toBeVisible();
      expect(subMenuElement.getAttribute("data-popper-placement")).toContain("left");
    });
  });

  it("should open the submenu when no submenuPosition is specified", async () => {
    const title = "Main Item";
    const submenuTitle = "Sub Item";

    const { queryByText, container } = render(
      <MenuItem index={0} activeItemIndex={0} title={title} isParentMenuVisible hasOpenSubMenu>
        <Menu>
          <MenuItem title={submenuTitle} />
        </Menu>
      </MenuItem>
    );
    const menuItemElement = queryByText(title);
    await act(async () => {
      fireEvent.mouseEnter(menuItemElement);
    });

    await waitFor(() => {
      const subMenuElement = container.querySelector("[data-popper-placement]");
      expect(subMenuElement).toBeVisible();
      expect(subMenuElement).toHaveAttribute("data-popper-placement");
    });
  });

  it("should flip the submenu away from the edge when it would overflow the viewport", async () => {
    const title = "Main Item";
    const submenuTitle = "Sub Item";

    // Force the anchor to sit against the right viewport edge so a right-opening
    // submenu would overflow and the flip middleware must move it to the left.
    const rectSpy = vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue({
      x: window.innerWidth - 10,
      y: 100,
      top: 100,
      left: window.innerWidth - 10,
      right: window.innerWidth - 10 + 200,
      bottom: 140,
      width: 200,
      height: 40,
      toJSON: () => ({})
    } as DOMRect);

    try {
      const { queryByText, container } = render(
        <MenuItem index={0} activeItemIndex={0} title={title} isParentMenuVisible hasOpenSubMenu>
          <Menu>
            <MenuItem title={submenuTitle} />
          </Menu>
        </MenuItem>
      );
      const menuItemElement = queryByText(title);
      await act(async () => {
        fireEvent.mouseEnter(menuItemElement);
      });

      await waitFor(() => {
        const subMenuElement = container.querySelector("[data-popper-placement]");
        expect(subMenuElement).toBeVisible();
        expect(subMenuElement.getAttribute("data-popper-placement")).toContain("left");
      });
    } finally {
      rectSpy.mockRestore();
    }
  });

  it("should render Label when pass a string", () => {
    const labelText = "Label Text";
    const { getByText } = render(<MenuItem title={title} label={labelText} />);
    const labelElement = getByText(labelText);
    expect(labelElement).toBeTruthy();
  });

  it("should render the Label component with props when pass a component", () => {
    const labelText = "Label Text";
    const { getByTestId } = render(
      <MenuItem title={title} label={<Label text={labelText} color="dark" kind="line" />} />
    );
    const labelElement = getByTestId("label");
    expect(labelElement).toBeTruthy();
    const { getAllByTestId } = within(labelElement);
    const labelTextElement = getAllByTestId("text")[0];
    expect(labelTextElement).toHaveClass("colorDark");
    expect(labelTextElement).toHaveClass("kindLine");
  });

  describe("accessibility", () => {
    it("should not emit aria-selected, which is invalid on the menuitem role", () => {
      const { getByRole } = render(<MenuItem title={title} index={0} activeItemIndex={0} />);
      expect(getByRole("menuitem")).not.toHaveAttribute("aria-selected");
    });

    it("should mark the active item with aria-current", () => {
      const { getByRole } = render(<MenuItem title={title} index={0} activeItemIndex={0} />);
      expect(getByRole("menuitem")).toHaveAttribute("aria-current", "true");
    });

    it("should expose disabled items as aria-disabled", () => {
      const { getByRole } = render(<MenuItem title={title} disabled />);
      expect(getByRole("menuitem")).toHaveAttribute("aria-disabled", "true");
    });

    it("should not emit aria-disabled on enabled items", () => {
      const { getByRole } = render(<MenuItem title={title} />);
      expect(getByRole("menuitem")).not.toHaveAttribute("aria-disabled");
    });
  });

  describe.skip("click", () => {
    it("should call the callback on click", async () => {
      const onClick = vi.fn();
      const { getByText } = render(<MenuItem title={title} onClick={onClick} index={1} activeItemIndex={1} />);

      const menuItemElement = getByText(title);
      await act(() => {
        fireEvent.mouseEnter(menuItemElement);
        fireEvent.click(menuItemElement);
      });

      await waitFor(() => expect(onClick.mock.calls.length).toEqual(1));
    });
  });
});
