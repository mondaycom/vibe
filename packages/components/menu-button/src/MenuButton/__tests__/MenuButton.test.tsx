import { describe, it, expect } from "vitest";
import React from "react";
import renderer from "react-test-renderer";
import { createEvent, fireEvent, render, screen, waitFor, waitForElementToBeRemoved } from "@testing-library/react";
import MenuButton from "../MenuButton";
import { Bolt } from "@vibe/icons";
import { Button } from "@vibe/button";
import { Menu, MenuItem } from "@vibe/menu";
import userEvent from "@testing-library/user-event";

describe("MenuButton", () => {
  it("renders correctly with empty props", () => {
    const tree = renderer
      .create(
        <MenuButton>
          <div>Menu</div>
        </MenuButton>
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  it("renders correctly with size Large", () => {
    const tree = renderer
      .create(
        <MenuButton size="large">
          <div>Menu</div>
        </MenuButton>
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  it("renders correctly with Bolt Icon", () => {
    const tree = renderer
      .create(
        <MenuButton component={Bolt} text="Hello">
          <div>Menu</div>
        </MenuButton>
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  it("renders correctly with .dummy-class-name", () => {
    const tree = renderer
      .create(
        <MenuButton className="dummy-class-name">
          <div>Menu</div>
        </MenuButton>
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  it("renders correctly with tooltip content", () => {
    const tree = renderer
      .create(
        <MenuButton tooltipContent="tooltip content">
          <div>Menu</div>
        </MenuButton>
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  it("renders correctly with showTooltipOnlyOnTriggerElement and tooltip content", () => {
    const tree = renderer
      .create(
        <MenuButton showTooltipOnlyOnTriggerElement tooltipContent="tooltip content">
          <div>Menu</div>
        </MenuButton>
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  it("renders correctly with showTooltipOnlyOnTriggerElement and without tooltip content", () => {
    const tree = renderer
      .create(
        <MenuButton showTooltipOnlyOnTriggerElement>
          <div>Menu</div>
        </MenuButton>
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  it("renders correctly with a default Menu icon at the end", () => {
    const tree = renderer
      .create(
        <MenuButton text="Hello" componentPosition="start">
          <div>Menu</div>
        </MenuButton>
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  it("renders correctly with Button triggerElement", () => {
    const tree = renderer
      .create(
        <MenuButton
          triggerElement={props => (
            <Button kind="primary" {...props} className={""}>
              Button
            </Button>
          )}
        ></MenuButton>
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  // TODO - fix this test
  it.skip("renders correctly with open state", () => {
    const tree = renderer
      .create(
        <MenuButton open>
          <div>Menu</div>
        </MenuButton>
      )
      .toJSON();
    expect(tree).toMatchSnapshot();
  });

  describe("Click", () => {
    it("should show menu", async () => {
      const { getByLabelText } = render(
        <MenuButton aria-label="Menu Button">
          <div>Menu</div>
        </MenuButton>
      );
      const button = getByLabelText("Menu Button");
      await waitFor(() => {
        fireEvent.click(button);
      });
      const menu = await screen.findByText("Menu");
      expect(menu).toBeTruthy();
    });
  });

  describe("Item Click", () => {
    it.each`
      closeMenuOnItemClick | expected
      ${true}              | ${"close"}
      ${false}             | ${"not close"}
    `(
      "should $expected menu after clicking enter when closeMenuOnItemClick is $closeMenuOnItemClick",
      async ({ closeMenuOnItemClick }) => {
        const { getByLabelText } = render(
          <MenuButton aria-label="Menu Button" closeMenuOnItemClick={closeMenuOnItemClick}>
            <Menu>
              <MenuItem title="Menu Item" />
            </Menu>
          </MenuButton>
        );
        const button = getByLabelText("Menu Button");
        await waitFor(async () => {
          fireEvent.click(button);
          expect(await screen.findAllByText("Menu Item")).toBeTruthy();
          userEvent.type(button, "{enter}");
        });
        if (closeMenuOnItemClick) {
          await waitForElementToBeRemoved(() => screen.queryByText("Menu Item"));
          expect(screen.queryByText("Menu Item")).toBeFalsy();
        } else {
          expect(screen.queryByText("Menu Item")).toBeTruthy();
        }
      }
    );
  });
  describe("Tab key", () => {
    const renderWithSurroundings = (props: Partial<React.ComponentProps<typeof MenuButton>> = {}) =>
      render(
        <>
          <button type="button">Before</button>
          <MenuButton aria-label="Menu Button" hideWhenReferenceHidden={false} {...props}>
            <Menu>
              <MenuItem title="First Item" />
              <MenuItem title="Second Item" />
            </Menu>
          </MenuButton>
          <button type="button">After</button>
        </>
      );

    const openMenu = async () => {
      fireEvent.click(screen.getByLabelText("Menu Button"));
      await screen.findByText("First Item");
      const menu = screen.getByRole("menu");
      await waitFor(() => expect(menu.contains(document.activeElement)).toBe(true));
      return menu;
    };

    const pressTab = (shiftKey = false) => {
      const target = document.activeElement || document.body;
      fireEvent.keyDown(target, { key: "Tab", shiftKey });
      fireEvent.keyUp(document.activeElement || document.body, { key: "Tab", shiftKey });
    };

    it("should return focus to the trigger on Tab by default", async () => {
      renderWithSurroundings();
      await openMenu();
      pressTab();
      await waitFor(() => expect(screen.queryByText("First Item")).toBeFalsy());
      await waitFor(() => expect(document.activeElement).toBe(screen.getByLabelText("Menu Button")));
    });

    describe("with shouldTabMoveFocus", () => {
      it("should close the menu and move focus to the element after the trigger on Tab", async () => {
        renderWithSurroundings({ shouldTabMoveFocus: true });
        await openMenu();
        pressTab();
        await waitFor(() => expect(screen.queryByText("First Item")).toBeFalsy());
        expect(document.activeElement).toBe(screen.getByText("After"));
        expect(screen.getByLabelText("Menu Button")).toHaveAttribute("aria-expanded", "false");
      });

      it("should not move focus back to the trigger after closing on Tab", async () => {
        renderWithSurroundings({ shouldTabMoveFocus: true });
        await openMenu();
        pressTab();
        await waitFor(() => expect(screen.queryByText("First Item")).toBeFalsy());
        await new Promise(resolve => window.requestAnimationFrame(resolve));
        expect(document.activeElement).toBe(screen.getByText("After"));
      });

      it("should close the menu and move focus to the trigger on Shift+Tab", async () => {
        renderWithSurroundings({ shouldTabMoveFocus: true });
        await openMenu();
        pressTab(true);
        await waitFor(() => expect(screen.queryByText("First Item")).toBeFalsy());
        expect(document.activeElement).toBe(screen.getByLabelText("Menu Button"));
      });

      it("should still return focus to the trigger on Escape", async () => {
        renderWithSurroundings({ shouldTabMoveFocus: true });
        await openMenu();
        fireEvent.keyDown(document.activeElement, { key: "Escape" });
        fireEvent.keyUp(document.activeElement, { key: "Escape" });
        await waitFor(() => expect(screen.queryByText("First Item")).toBeFalsy());
        await waitFor(() => expect(document.activeElement).toBe(screen.getByLabelText("Menu Button")));
      });

      it("should let Tab move between focusable elements of a non-menu content", async () => {
        render(
          <>
            <MenuButton aria-label="Menu Button" hideWhenReferenceHidden={false} shouldTabMoveFocus>
              <div>
                <input aria-label="First Input" />
                <input aria-label="Second Input" />
              </div>
            </MenuButton>
            <button type="button">After</button>
          </>
        );
        fireEvent.click(screen.getByLabelText("Menu Button"));
        const firstInput = await screen.findByLabelText("First Input");
        firstInput.focus();
        const event = createEvent.keyDown(firstInput, { key: "Tab" });
        fireEvent(firstInput, event);
        expect(event.defaultPrevented).toBe(false);
        expect(screen.getByLabelText("Menu Button")).toHaveAttribute("aria-expanded", "true");

        const secondInput = screen.getByLabelText("Second Input");
        secondInput.focus();
        pressTab();
        await waitFor(() => expect(screen.queryByLabelText("Second Input")).toBeFalsy());
        expect(document.activeElement).toBe(screen.getByText("After"));
      });
    });
  });
});
