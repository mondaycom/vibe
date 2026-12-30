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

  describe("shouldPortalSubMenu", () => {
    const renderMenuWithSubMenu = (shouldPortalSubMenu?: boolean) => {
      const onClose = vi.fn();
      const { container } = render(
        <Menu onClose={onClose}>
          <MenuItem title="Main Item" isParentMenuVisible hasOpenSubMenu shouldPortalSubMenu={shouldPortalSubMenu}>
            <Menu tabIndex={0}>
              <MenuItem title="Sub Item" />
            </Menu>
          </MenuItem>
        </Menu>
      );
      return { container, onClose, menuElement: container.querySelector('[role="menu"]') };
    };

    it("should keep the submenu inside the menu by default", async () => {
      const { container } = renderMenuWithSubMenu();
      const menuItemElement = container.querySelector('[role="menuitem"]');
      await act(async () => {
        fireEvent.mouseEnter(menuItemElement);
      });

      await waitFor(() => expect(container.querySelector("[data-popper-placement]")).toBeInTheDocument());
      expect(document.body.querySelector("[data-vibe-portaled-submenu]")).toBeNull();
    });

    it("should move the submenu out of the menu subtree when opted in", async () => {
      const { container, menuElement } = renderMenuWithSubMenu(true);
      const menuItemElement = container.querySelector('[role="menuitem"]');
      await act(async () => {
        fireEvent.mouseEnter(menuItemElement);
      });

      await waitFor(() => expect(document.body.querySelector("[data-vibe-portaled-submenu]")).toBeInTheDocument());
      const subMenu = document.body.querySelector("[data-vibe-portaled-submenu]");
      // The point of the fix: the submenu is no longer inside an ancestor that can clip it.
      expect(menuElement.contains(subMenu)).toBe(false);
      expect(container.querySelector("[data-popper-placement]")).toBeNull();
    });

    it("should point the menu item at its portaled submenu with aria-owns", async () => {
      const { container } = renderMenuWithSubMenu(true);
      const menuItemElement = container.querySelector('[role="menuitem"]');
      await act(async () => {
        fireEvent.mouseEnter(menuItemElement);
      });

      await waitFor(() => expect(document.body.querySelector("[data-vibe-portaled-submenu]")).toBeInTheDocument());
      const subMenu = document.body.querySelector("[data-vibe-portaled-submenu]");
      expect(menuItemElement).toHaveAttribute("aria-owns", subMenu.id);
    });

    it("should not set aria-owns when the submenu is inline", () => {
      const { container } = renderMenuWithSubMenu();
      expect(container.querySelector('[role="menuitem"]')).not.toHaveAttribute("aria-owns");
    });

    it("should not set aria-owns when the portaled child is not a Menu and will not render", () => {
      const consoleErrorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
      const { getByRole } = render(
        <MenuItem id="item" title={title} shouldPortalSubMenu>
          <div>Not a menu</div>
        </MenuItem>
      );
      expect(getByRole("menuitem")).not.toHaveAttribute("aria-owns");
      consoleErrorSpy.mockRestore();
    });

    it("should not close the owning menu when focus moves into a portaled submenu", async () => {
      const { container, onClose, menuElement } = renderMenuWithSubMenu(true);
      const menuItemElement = container.querySelector('[role="menuitem"]');
      await act(async () => {
        fireEvent.mouseEnter(menuItemElement);
      });

      await waitFor(() => expect(document.body.querySelector("[data-vibe-portaled-submenu]")).toBeInTheDocument());
      const subMenu = document.body.querySelector("[data-vibe-portaled-submenu]");

      await act(async () => {
        fireEvent.focus(menuItemElement);
        fireEvent.blur(menuElement, { relatedTarget: subMenu });
      });

      expect(onClose).not.toHaveBeenCalled();
    });

    it("should still close the owning menu when focus moves outside it entirely", async () => {
      const outside = document.createElement("button");
      document.body.appendChild(outside);

      try {
        const { container, onClose, menuElement } = renderMenuWithSubMenu(true);
        const menuItemElement = container.querySelector('[role="menuitem"]');

        await act(async () => {
          fireEvent.focus(menuItemElement);
          fireEvent.blur(menuElement, { relatedTarget: outside });
        });

        expect(onClose).toHaveBeenCalled();
      } finally {
        outside.remove();
      }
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

  describe("aria-haspopup", () => {
    it("should not set aria-haspopup or aria-expanded without a submenu", () => {
      const { getByRole } = render(<MenuItem title={title} />);
      const menuItem = getByRole("menuitem");
      expect(menuItem).not.toHaveAttribute("aria-haspopup");
      expect(menuItem).not.toHaveAttribute("aria-expanded");
    });

    it("should default to aria-haspopup='true' with aria-expanded for a Menu submenu", () => {
      const { getByRole } = render(
        <MenuItem title={title}>
          <Menu>
            <MenuItem title="Sub Item" />
          </Menu>
        </MenuItem>
      );
      const menuItem = getByRole("menuitem");
      expect(menuItem).toHaveAttribute("aria-haspopup", "true");
      expect(menuItem).toHaveAttribute("aria-expanded", "false");
    });

    it("should use the provided aria-haspopup value over the submenu default", () => {
      const { getByRole } = render(
        <MenuItem title={title} aria-haspopup="dialog">
          <Menu>
            <MenuItem title="Sub Item" />
          </Menu>
        </MenuItem>
      );
      const menuItem = getByRole("menuitem");
      expect(menuItem).toHaveAttribute("aria-haspopup", "dialog");
      expect(menuItem).toHaveAttribute("aria-expanded", "false");
    });

    it("should set the provided aria-haspopup value on an item without a submenu", () => {
      const { getByRole } = render(<MenuItem title={title} aria-haspopup="dialog" />);
      const menuItem = getByRole("menuitem");
      expect(menuItem).toHaveAttribute("aria-haspopup", "dialog");
      expect(menuItem).not.toHaveAttribute("aria-expanded");
    });

    it("should allow suppressing aria-haspopup with false", () => {
      const { getByRole } = render(
        <MenuItem title={title} aria-haspopup={false}>
          <Menu>
            <MenuItem title="Sub Item" />
          </Menu>
        </MenuItem>
      );
      expect(getByRole("menuitem")).toHaveAttribute("aria-haspopup", "false");
    });

    it("should not advertise a popup when the child is not a Menu and will not render", () => {
      const consoleErrorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
      const { getByRole } = render(
        <MenuItem title={title}>
          <div>Not a menu</div>
        </MenuItem>
      );
      const menuItem = getByRole("menuitem");
      expect(menuItem).not.toHaveAttribute("aria-haspopup");
      expect(menuItem).not.toHaveAttribute("aria-expanded");
      consoleErrorSpy.mockRestore();
    });
  });

  describe("accessibleDisabled", () => {
    it("sets aria-disabled on disabled items", () => {
      const { getByRole } = render(<MenuItem title={title} disabled />);
      expect(getByRole("menuitem")).toHaveAttribute("aria-disabled", "true");
    });

    it("does not call onClick when accessibleDisabled item is activated", () => {
      const onClick = vi.fn();
      const { getByRole } = render(
        <MenuItem
          title={title}
          disabled
          accessibleDisabled
          onClick={onClick}
          index={0}
          activeItemIndex={0}
          setActiveItemIndex={vi.fn()}
          setSubMenuIsOpenByIndex={vi.fn()}
          closeMenu={vi.fn()}
        />
      );
      fireEvent.click(getByRole("menuitem"));
      expect(onClick).not.toHaveBeenCalled();
    });

    it("does not open a submenu when accessibleDisabled parent is activated", () => {
      const setSubMenuIsOpenByIndex = vi.fn();
      const { getByRole, queryByText } = render(
        <MenuItem
          title="Main Item"
          disabled
          accessibleDisabled
          index={0}
          activeItemIndex={0}
          isParentMenuVisible
          setActiveItemIndex={vi.fn()}
          setSubMenuIsOpenByIndex={setSubMenuIsOpenByIndex}
          closeMenu={vi.fn()}
        >
          <Menu>
            <MenuItem title="Sub Item" />
          </Menu>
        </MenuItem>
      );
      fireEvent.click(getByRole("menuitem"));
      fireEvent.keyDown(getByRole("menuitem"), { key: "ArrowRight" });
      expect(setSubMenuIsOpenByIndex).not.toHaveBeenCalled();
      expect(queryByText("Sub Item")).toBeFalsy();
    });
  });
});
