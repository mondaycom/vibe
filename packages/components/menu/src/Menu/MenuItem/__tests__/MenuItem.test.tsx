import { vi, describe, it, expect } from "vitest";
import React from "react";
import { render, waitFor, fireEvent, act, within } from "@testing-library/react";
import MenuItem from "../MenuItem";
import Menu from "../../Menu/Menu";
import MenuGridItem from "../../MenuGridItem/MenuGridItem";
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

  describe("keyboard activation", () => {
    const activateFirstItem = async (target: HTMLElement) => {
      await act(async () => {
        fireEvent.keyDown(target, { key: "ArrowDown" });
      });
    };

    it("should call the callback when Space is pressed on the active item", async () => {
      const onClick = vi.fn();
      const { getByRole } = render(
        <Menu>
          <MenuItem title={title} onClick={onClick} />
        </Menu>
      );
      const menuElement = getByRole("menu");
      await activateFirstItem(menuElement);

      await act(async () => {
        fireEvent.keyDown(menuElement, { key: " " });
      });

      await waitFor(() => expect(onClick).toHaveBeenCalledTimes(1));
    });

    it("should prevent the default page scroll when Space activates the active item", async () => {
      const { getByRole } = render(
        <Menu>
          <MenuItem title={title} onClick={vi.fn()} />
        </Menu>
      );
      const menuElement = getByRole("menu");
      await activateFirstItem(menuElement);

      let notPrevented: boolean;
      await act(async () => {
        notPrevented = fireEvent.keyDown(menuElement, { key: " " });
      });

      expect(notPrevented).toBe(false);
    });

    it("should still call the callback when Enter is pressed on the active item", async () => {
      const onClick = vi.fn();
      const { getByRole } = render(
        <Menu>
          <MenuItem title={title} onClick={onClick} />
        </Menu>
      );
      const menuElement = getByRole("menu");
      await activateFirstItem(menuElement);

      await act(async () => {
        fireEvent.keyDown(menuElement, { key: "Enter" });
      });

      await waitFor(() => expect(onClick).toHaveBeenCalledTimes(1));
    });

    it("should not call the callback when Space is pressed on a disabled item", async () => {
      const onClick = vi.fn();
      const { getByRole } = render(
        <Menu>
          <MenuItem title={title} onClick={onClick} disabled />
        </Menu>
      );
      const menuElement = getByRole("menu");
      await activateFirstItem(menuElement);

      await act(async () => {
        fireEvent.keyDown(menuElement, { key: " " });
      });

      expect(onClick).not.toHaveBeenCalled();
    });

    it("should open the submenu when Space is pressed on an item with children", async () => {
      const { getByRole, container } = render(
        <Menu>
          <MenuItem title="Main Item">
            <Menu>
              <MenuItem title="Sub Item" />
            </Menu>
          </MenuItem>
        </Menu>
      );
      const menuElement = getByRole("menu");
      await activateFirstItem(menuElement);

      await act(async () => {
        fireEvent.keyDown(menuElement, { key: " " });
      });

      await waitFor(() => expect(container.querySelector("[data-popper-placement]")).toBeVisible());
    });

    it("should not treat a space typed into a field inside the menu as activation", async () => {
      const onClick = vi.fn();
      const { getByRole } = render(
        <Menu>
          <MenuItem title={title} onClick={onClick} />
          <MenuGridItem>
            <input aria-label="Filter" />
          </MenuGridItem>
        </Menu>
      );
      const menuElement = getByRole("menu");
      await activateFirstItem(menuElement);
      const input = getByRole("textbox", { name: "Filter" });

      let notPrevented: boolean;
      await act(async () => {
        notPrevented = fireEvent.keyDown(input, { key: " " });
      });

      expect(onClick).not.toHaveBeenCalled();
      expect(notPrevented).toBe(true);
    });

    it("should prevent the default page scroll when Space is pressed on the menu with no active item", async () => {
      const onClick = vi.fn();
      const { getByRole } = render(
        <Menu>
          <MenuItem title={title} onClick={onClick} />
        </Menu>
      );

      let notPrevented: boolean;
      await act(async () => {
        notPrevented = fireEvent.keyDown(getByRole("menu"), { key: " " });
      });

      expect(onClick).not.toHaveBeenCalled();
      expect(notPrevented).toBe(false);
    });

    it.each([
      ["a select", <select aria-label="Field" key="field" />, "combobox"],
      ["an element with role textbox", <div role="textbox" aria-label="Field" tabIndex={0} key="field" />, "textbox"],
      ["a button", <button type="button" aria-label="Field" key="field" />, "button"],
      ["a link", <a href="#field" aria-label="Field" key="field" />, "link"]
    ])("should not treat Space pressed on %s inside the menu as activation", async (_name, field, role) => {
      const onClick = vi.fn();
      const { getByRole, getAllByRole } = render(
        <Menu>
          <MenuItem title={title} onClick={onClick} />
          <MenuGridItem>{field}</MenuGridItem>
        </Menu>
      );
      await activateFirstItem(getByRole("menu"));
      fireEvent.mouseEnter(getAllByRole("menuitem")[0]);

      let notPrevented: boolean;
      await act(async () => {
        notPrevented = fireEvent.keyDown(getByRole(role, { name: "Field" }), { key: " " });
      });

      expect(onClick).not.toHaveBeenCalled();
      expect(notPrevented).toBe(true);
    });

    describe("useDocumentEventListeners", () => {
      it("should leave Space to the focused element, since the menu does not own focus", async () => {
        const onClick = vi.fn();
        render(
          <Menu useDocumentEventListeners>
            <MenuItem title={title} onClick={onClick} />
          </Menu>
        );
        await activateFirstItem(document.body);

        let notPrevented: boolean;
        await act(async () => {
          notPrevented = fireEvent.keyDown(document.body, { key: " " });
        });

        expect(onClick).not.toHaveBeenCalled();
        expect(notPrevented).toBe(true);
      });

      it("should still call the callback on Enter", async () => {
        const onClick = vi.fn();
        render(
          <Menu useDocumentEventListeners>
            <MenuItem title={title} onClick={onClick} />
          </Menu>
        );
        await activateFirstItem(document.body);

        await act(async () => {
          fireEvent.keyDown(document.body, { key: "Enter" });
        });

        await waitFor(() => expect(onClick).toHaveBeenCalledTimes(1));
      });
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
});
