import { describe, it, expect } from "vitest";
import React from "react";
import { render, waitFor } from "@testing-library/react";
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
  describe("no-options message announcement", () => {
    it("should keep the role=status element inside the listbox by default", () => {
      const { container } = renderBaseList({ options: [], noOptionsMessage: "No items available" });

      const status = container.querySelectorAll('[role="status"]');
      expect(status).toHaveLength(1);
      expect(status[0].closest("ul")).not.toBeNull();
      expect(status[0]).toHaveTextContent("No items available");
      expect(container.firstElementChild?.tagName).toBe("UL");
      expect(container.childElementCount).toBe(1);
    });

    it("should announce the message through a live region outside the listbox when opted in", async () => {
      const { container } = renderBaseList({
        options: [],
        noOptionsMessage: "No items available",
        isNoOptionsMessageAnnounced: true
      });

      const list = container.querySelector("ul");
      const liveRegion = container.querySelector(':scope > [role="status"]');
      expect(list?.querySelector('[role="status"]')).toBeNull();
      expect(liveRegion).not.toBeNull();
      expect(liveRegion).toBeEmptyDOMElement();
      expect(list?.firstElementChild).toHaveAttribute("aria-hidden", "true");
      expect(list).toHaveTextContent("No items available");

      await waitFor(() => expect(liveRegion).toHaveTextContent("No items available"));
    });

    it("should announce the text of a custom no-options node when opted in", async () => {
      const { container } = renderBaseList({
        options: [],
        noOptionsMessage: <span>Nothing matches your search</span>,
        isNoOptionsMessageAnnounced: true
      });

      const liveRegion = container.querySelector(':scope > [role="status"]');
      expect(container.querySelector("ul")?.firstElementChild).not.toHaveAttribute("aria-hidden");
      await waitFor(() => expect(liveRegion).toHaveTextContent("Nothing matches your search"));
    });

    it("should clear the live region when options are available or the list is not rendered", async () => {
      const { container, rerender } = render(
        <BaseList options={[]} noOptionsMessage="No items available" isNoOptionsMessageAnnounced />
      );
      const liveRegion = container.querySelector(':scope > [role="status"]');
      await waitFor(() => expect(liveRegion).toHaveTextContent("No items available"));

      rerender(<BaseList options={options} noOptionsMessage="No items available" isNoOptionsMessageAnnounced />);
      expect(liveRegion).toBeEmptyDOMElement();

      rerender(
        <BaseList
          options={[]}
          noOptionsMessage="No items available"
          isNoOptionsMessageAnnounced
          renderOptions={false}
        />
      );
      await new Promise(resolve => setTimeout(resolve, 150));
      expect(liveRegion).toBeEmptyDOMElement();
    });
  });
});
