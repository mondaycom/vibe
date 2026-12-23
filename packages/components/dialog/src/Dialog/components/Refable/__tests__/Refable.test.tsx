import { vi, afterEach, describe, it, expect } from "vitest";
import React from "react";
import { cleanup } from "@testing-library/react-hooks";
import { fireEvent, render } from "@testing-library/react";
import { Refable } from "../Refable";

describe("Refable", () => {
  afterEach(() => {
    cleanup();
  });

  it("should render nothing if an invalid child is passed", () => {
    const { container } = render(<Refable>{`invalid`}</Refable>);

    expect(container.innerHTML).toBe("");
  });

  it("should be able to render an intractable single JSX element", () => {
    const onClickCallback = vi.fn();

    const { getAllByTestId } = render(
      <Refable data-testid="ref-component" onClick={onClickCallback}>
        <span>test</span>
      </Refable>
    );

    const components = getAllByTestId("ref-component");
    expect(components.length).toBe(1);
    const [component] = components;
    expect(component.innerHTML).toBe("test");
    expect(component.getAttribute("data-testid")).toBe("ref-component");
    fireEvent.click(component);
    expect(onClickCallback.mock.calls.length).toBe(1);
  });

  it("should be able to render multiple intractable JSX elements", () => {
    const onClickCallback = vi.fn();

    const { getAllByTestId } = render(
      <Refable data-testid="ref-component" onClick={onClickCallback}>
        <span>test</span>
        <span>test</span>
      </Refable>
    );

    const components = getAllByTestId("ref-component");
    expect(components.length).toBe(2);
    components.forEach(component => {
      expect(component.innerHTML).toBe("test");
      expect(component.getAttribute("data-testid")).toBe("ref-component");
      fireEvent.click(component);
    });
    expect(onClickCallback.mock.calls.length).toBe(2);
  });

  it("should be able to render an intractable function component", () => {
    const onClickCallback = vi.fn();
    const InlineComponent = () => {
      return <div>test</div>;
    };

    const { getByTestId } = render(
      <Refable data-testid="ref-component" onClick={onClickCallback}>
        <InlineComponent />
      </Refable>
    );

    const component = getByTestId("ref-component");
    expect(component.innerHTML).toBe("<div>test</div>");
    fireEvent.click(component);
    expect(onClickCallback.mock.calls.length).toBe(1);
  });

  it("should wrap a function component with a span", () => {
    const onClickCallback = vi.fn();
    const InlineComponent = () => {
      return <div>test</div>;
    };

    const { container } = render(
      <Refable data-testid="ref-component" onClick={onClickCallback}>
        <InlineComponent />
      </Refable>
    );

    expect(container.innerHTML).toBe('<span data-testid="ref-component"><div>test</div></span>');
  });

  it("should clone a function component instead of wrapping it when shouldCloneChild is set", () => {
    const onClickCallback = vi.fn();
    const ref = React.createRef<HTMLElement>();
    const InlineComponent = React.forwardRef<HTMLLIElement, React.HTMLProps<HTMLLIElement>>((props, forwardedRef) => (
      <li ref={forwardedRef} {...props}>
        test
      </li>
    ));

    const { container } = render(
      <ul>
        <Refable ref={ref} onClick={onClickCallback} shouldCloneChild>
          <InlineComponent />
        </Refable>
      </ul>
    );

    const item = container.querySelector("ul").firstElementChild;
    expect(item.tagName).toBe("LI");
    expect(ref.current).toBe(item);
    fireEvent.click(item);
    expect(onClickCallback).toHaveBeenCalledTimes(1);
  });
});
