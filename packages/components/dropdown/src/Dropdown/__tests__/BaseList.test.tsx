import { describe, it, expect } from "vitest";
import React from "react";
import { render, within } from "@testing-library/react";
import { axe } from "jest-axe";
import BaseList from "../components/DropdownBaseList/DropdownBaseList";
import { type DropdownBaseListProps } from "../components/DropdownBaseList/DropdownBaseList.types";

function renderBaseList(props?: Partial<DropdownBaseListProps<any>>) {
  const defaultProps: DropdownBaseListProps<any> = {
    options: [],
    ...props
  };

  return render(<BaseList {...defaultProps} />);
}

describe("BaseList", () => {
  const options = [
    {
      label: "Group 1",
      options: [
        { label: "Option 1", value: "opt1", index: 0 },
        { label: "Option 2", value: "opt2", index: 1, disabled: true }
      ]
    },
    {
      label: "Group 2",
      options: [
        { label: "Option 3", value: "opt3", index: 2 },
        { label: "Option 4", value: "opt4", index: 3 }
      ]
    }
  ];
  it("should render correctly with all props", () => {
    const { getByText } = renderBaseList({
      options,
      size: "large",
      withGroupDivider: true,
      dir: "rtl",
      noOptionsMessage: "No options available"
    });

    expect(getByText("Group 1")).toBeInTheDocument();
    expect(getByText("Group 2")).toBeInTheDocument();
    expect(getByText("Option 1")).toBeInTheDocument();
    expect(getByText("Option 2")).toBeInTheDocument();
    expect(getByText("Option 3")).toBeInTheDocument();
    expect(getByText("Option 4")).toBeInTheDocument();
  });

  describe("with declared props", () => {
    it("should display group labels when provided", () => {
      const { getByText } = renderBaseList({ options });

      expect(getByText("Group 1")).toBeInTheDocument();
      expect(getByText("Group 2")).toBeInTheDocument();
    });

    it("should apply the selected class to the selected item", () => {
      const { getByText } = renderBaseList({
        options,
        selectedItems: [{ index: 0, value: "opt1", label: "Option 1" }]
      });

      expect(getByText("Option 1").parentNode).toHaveClass("selected");
    });

    it("should apply the selected class to multiple selected items", () => {
      const { getByText } = renderBaseList({
        options,
        selectedItems: [
          { index: 0, value: "opt1", label: "Option 1" },
          { label: "Option 4", value: "opt4", index: 3 }
        ]
      });

      expect(getByText("Option 1").parentNode).toHaveClass("selected");
      expect(getByText("Option 2").parentNode).not.toHaveClass("selected");
      expect(getByText("Option 3").parentNode).not.toHaveClass("selected");
      expect(getByText("Option 4").parentNode).toHaveClass("selected");
    });

    it("should no apply selected class when no selected items", () => {
      const { getByText } = renderBaseList({
        options,
        selectedItems: []
      });

      expect(getByText("Option 1").parentNode).not.toHaveClass("selected");
      expect(getByText("Option 2").parentNode).not.toHaveClass("selected");
      expect(getByText("Option 3").parentNode).not.toHaveClass("selected");
      expect(getByText("Option 4").parentNode).not.toHaveClass("selected");
    });

    it("should apply the highlighted class to the highlighted item", () => {
      const { getByText } = renderBaseList({
        options,
        highlightedIndex: 0
      });

      expect(getByText("Option 1").parentNode).toHaveClass("highlighted");
    });

    it("should apply the disabled class when an option is disabled", () => {
      const { getByText } = renderBaseList({ options });

      expect(getByText("Option 2").parentNode).toHaveClass("disabled");
    });

    it("should display a no-options message when the list is empty", () => {
      const { getByText } = renderBaseList({ options: [], noOptionsMessage: "No items available" });

      expect(getByText("No items available")).toBeInTheDocument();
    });

    it("should display group dividers when `withGroupDivider` is true", () => {
      const { container } = renderBaseList({ options, withGroupDivider: true });

      expect(container.getElementsByClassName("divider").length).toBe(1);
    });

    it("should support a custom option renderer", () => {
      const customRenderer = (item: any) => <div data-testid="custom-renderer">Renderer - {item.label}</div>;
      const { getByText } = renderBaseList({ options, itemRenderer: customRenderer });

      expect(getByText("Renderer - Option 1")).toBeInTheDocument();
      expect(getByText("Renderer - Option 2")).toBeInTheDocument();
    });

    it("should have the correct `dir` attribute", () => {
      const { container } = renderBaseList({ options, dir: "rtl" });

      expect(container.querySelector("ul")).toHaveAttribute("dir", "rtl");
    });
  });

  describe("with custom type", () => {
    it("should work without explicit type parameter", () => {
      const simpleOptions = [
        {
          label: "Simple Group",
          options: [
            {
              index: 0,
              value: "simple-1",
              label: "Simple Item",
              customField: "custom value"
            }
          ]
        }
      ];

      const { getByText } = render(<BaseList options={simpleOptions} />);
      expect(getByText("Simple Item")).toBeInTheDocument();
    });

    it("should work with explicit type parameter", () => {
      type ExplicitType = Record<string, unknown> & {
        id: string;
        isActive: boolean;
      };

      const typedOptions = [
        {
          label: "Typed Group",
          options: [
            {
              index: 0,
              value: "typed-1",
              label: "Typed Item",
              id: "123",
              isActive: true
            }
          ]
        }
      ];

      const { getByText } = render(<BaseList<ExplicitType> options={typedOptions} />);
      expect(getByText("Typed Item")).toBeInTheDocument();
    });

    it("should work with itemRenderer without explicit type", () => {
      const simpleOptions = [
        {
          label: "Renderer Group",
          options: [
            {
              index: 0,
              value: "render-1",
              label: "Renderer Item",
              count: 42
            }
          ]
        }
      ];

      const simpleRenderer = (item: any) => <div data-testid="simple-rendered">{`${item.label}: ${item.count}`}</div>;

      const { getByTestId } = render(<BaseList options={simpleOptions} itemRenderer={simpleRenderer} />);

      expect(getByTestId("simple-rendered")).toHaveTextContent("Renderer Item: 42");
    });

    it("should work with itemRenderer and explicit type", () => {
      type ComplexType = Record<string, unknown> & {
        id: string;
        metadata: {
          version: number;
          status: string;
        };
      };

      const complexOptions = [
        {
          label: "Complex Group",
          options: [
            {
              index: 0,
              value: "complex-1",
              label: "Complex Item",
              id: "complex-1",
              metadata: {
                version: 2,
                status: "active"
              }
            }
          ]
        }
      ];

      const typedRenderer = (item: any) => {
        return (
          <div data-testid="complex-rendered">
            {`${item.label} (v${item.metadata.version}): ${item.metadata.status}`}
          </div>
        );
      };

      const { getByTestId } = render(<BaseList<ComplexType> options={complexOptions} itemRenderer={typedRenderer} />);

      expect(getByTestId("complex-rendered")).toHaveTextContent("Complex Item (v2): active");
    });
  });

  describe("hasAccessibleGroups", () => {
    const getMenuProps = (props?: Record<string, unknown>) => ({ ...props, id: "menu", role: "listbox" });

    it("should keep group titles and options as flat listbox children by default", () => {
      const { getByRole, queryAllByRole, getByText } = renderBaseList({ options, getMenuProps });

      expect(queryAllByRole("group")).toHaveLength(0);
      expect(getByText("Group 1").closest("li")?.parentElement).toBe(getByRole("listbox"));
      expect(getByText("Option 1").closest("li")?.parentElement).toBe(getByRole("listbox"));
    });

    it("should expose each labelled group as a group named by its visible title", () => {
      const { getAllByRole, getByRole } = renderBaseList({ options, getMenuProps, hasAccessibleGroups: true });

      const groups = getAllByRole("group");
      expect(groups).toHaveLength(2);
      expect(getByRole("group", { name: "Group 1" })).toHaveAttribute("aria-labelledby", "menu-group-0-title");
      expect(getByRole("group", { name: "Group 2" })).toHaveAttribute("aria-labelledby", "menu-group-1-title");
    });

    it("should place every option in exactly one group without changing option names", () => {
      const { getAllByRole, getByRole } = renderBaseList({ options, getMenuProps, hasAccessibleGroups: true });

      const groupOne = within(getByRole("group", { name: "Group 1" })).getAllByRole("option");
      const groupTwo = within(getByRole("group", { name: "Group 2" })).getAllByRole("option");
      expect(groupOne.map(option => option.textContent)).toEqual(["Option 1", "Option 2"]);
      expect(groupTwo.map(option => option.textContent)).toEqual(["Option 3", "Option 4"]);
      expect(getAllByRole("option")).toHaveLength(groupOne.length + groupTwo.length);
    });

    it("should keep the menu props on the outer listbox", () => {
      const { getByRole } = renderBaseList({
        options,
        getMenuProps,
        menuAriaLabel: "Columns",
        hasAccessibleGroups: true
      });

      const listbox = getByRole("listbox", { name: "Columns" });
      expect(listbox).toHaveAttribute("id", "menu");
    });

    it("should name groups with aria-label when the menu has no id", () => {
      const { getByRole } = renderBaseList({ options, hasAccessibleGroups: true });

      const group = getByRole("group", { name: "Group 1" });
      expect(group).toHaveAttribute("aria-label", "Group 1");
      expect(group).not.toHaveAttribute("aria-labelledby");
    });

    it("should not wrap groups that have no label", () => {
      const unlabelled = options.map(({ options: groupOptions }) => ({ options: groupOptions }));
      const { queryAllByRole, getByRole, getByText } = renderBaseList({
        options: unlabelled,
        getMenuProps,
        hasAccessibleGroups: true
      });

      expect(queryAllByRole("group")).toHaveLength(0);
      expect(getByText("Option 3").closest("li")?.parentElement).toBe(getByRole("listbox"));
    });

    it("should keep group dividers outside the groups", () => {
      const { container, getByRole } = renderBaseList({
        options,
        getMenuProps,
        withGroupDivider: true,
        hasAccessibleGroups: true
      });

      const dividers = container.getElementsByClassName("divider");
      expect(dividers).toHaveLength(1);
      expect(getByRole("group", { name: "Group 1" })).not.toContainElement(dividers[0] as HTMLElement);
    });

    it.each([false, true])("should have no axe violations (withGroupDivider=%s)", async withGroupDivider => {
      const { container } = renderBaseList({
        options,
        getMenuProps,
        menuAriaLabel: "Columns",
        withGroupDivider,
        hasAccessibleGroups: true
      });

      expect((await axe(container)).violations).toEqual([]);
    });
  });
});
