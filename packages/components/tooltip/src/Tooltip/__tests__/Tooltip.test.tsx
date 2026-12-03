import { vi, describe, it, expect } from "vitest";
import React from "react";
import { fireEvent, render, screen, waitFor, waitForElementToBeRemoved } from "@testing-library/react";
import Tooltip from "../Tooltip";

describe("Tooltip tests", () => {
  it("Should trigger onTooltipShow", async () => {
    const onTooltipShow = vi.fn();
    const { getByText } = render(
      <Tooltip content="content" onTooltipShow={onTooltipShow}>
        <div>hello</div>
      </Tooltip>
    );
    fireEvent.mouseOver(getByText("hello"));
    await waitFor(() => screen.getByText("content"));
    expect(onTooltipShow).toHaveBeenCalledTimes(1);
  });

  it("Shouldn't trigger onTooltipShow on keyboard focus", async () => {
    const onTooltipShow = vi.fn();
    const testId = "tooltip-button";
    const { getByTestId } = render(
      <Tooltip content="content" onTooltipShow={onTooltipShow}>
        <div data-testid={testId}>hello</div>
      </Tooltip>
    );
    fireEvent.focus(getByTestId(testId));
    expect(onTooltipShow).toHaveBeenCalledTimes(0);
  });

  it("Should trigger onTooltipShow on keyboard focus when addKeyboardHideShowTriggersByDefault is true", async () => {
    const onTooltipShow = vi.fn();
    const testId = "tooltip-button";
    const { getByTestId } = render(
      <Tooltip content="content" onTooltipShow={onTooltipShow} addKeyboardHideShowTriggersByDefault>
        <div data-testid={testId}>hello</div>
      </Tooltip>
    );
    fireEvent.focus(getByTestId(testId));
    await waitFor(() => screen.getByText("content"));
    expect(onTooltipShow).toHaveBeenCalledTimes(1);
  });

  it("Should trigger onTooltipHide", async () => {
    const onTooltipHide = vi.fn();
    const { getByText } = render(
      <Tooltip content="content" onTooltipHide={onTooltipHide}>
        <div>hello</div>
      </Tooltip>
    );
    fireEvent.mouseOver(getByText("hello"));
    await waitFor(() => screen.getByText("content"));
    fireEvent.mouseLeave(getByText("hello"));
    await waitForElementToBeRemoved(() => screen.getByText("content"));
    expect(onTooltipHide).toHaveBeenCalledTimes(1);
  });

  it("Shouldn't trigger onTooltipHide on keyboard blur", async () => {
    const onTooltipHide = vi.fn();
    const testId = "tooltip-button";
    const { getByTestId } = render(
      <Tooltip content="content" onTooltipHide={onTooltipHide}>
        <div data-testid={testId}>hello</div>
      </Tooltip>
    );
    fireEvent.mouseOver(getByTestId(testId));
    await waitFor(() => screen.getByText("content"));
    fireEvent.blur(getByTestId(testId));
    expect(onTooltipHide).toHaveBeenCalledTimes(0);
  });

  it("Should trigger onTooltipHide on keyboard blur by default", async () => {
    const onTooltipHide = vi.fn();
    const testId = "tooltip-button";
    const { getByTestId } = render(
      <Tooltip content="content" onTooltipHide={onTooltipHide}>
        <div data-testid={testId}>hello</div>
      </Tooltip>
    );
    fireEvent.mouseOver(getByTestId(testId));
    await waitFor(() => screen.getByText("content"));
    fireEvent.blur(getByTestId(testId));
    await waitForElementToBeRemoved(() => screen.getByText("content"));
    expect(onTooltipHide).toHaveBeenCalledTimes(1);
  });
});

describe("Tooltip accessible description", () => {
  it("Shouldn't describe the trigger or expose a tooltip role by default", () => {
    render(
      <Tooltip id="plain" content="content" shouldShowOnMount>
        <button type="button">trigger</button>
      </Tooltip>
    );
    expect(screen.getByRole("button", { name: "trigger" })).not.toHaveAttribute("aria-describedby");
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
    expect(screen.getAllByText("content")).toHaveLength(1);
  });

  it("Should describe the trigger with the tooltip content before the tooltip is ever shown", () => {
    render(
      <Tooltip id="described" content="content" hasAccessibleDescription>
        <button type="button">trigger</button>
      </Tooltip>
    );
    expect(screen.getByRole("button", { name: "trigger" })).toHaveAttribute(
      "aria-describedby",
      "described-description"
    );
    expect(document.getElementById("described-description")).toHaveTextContent("content");
  });

  it("Should expose the shown tooltip container with role tooltip and the id prop", () => {
    render(
      <Tooltip id="described" content="content" hasAccessibleDescription shouldShowOnMount>
        <button type="button">trigger</button>
      </Tooltip>
    );
    expect(screen.getByRole("tooltip")).toHaveAttribute("id", "described");
  });

  it("Should merge the description id into an aria-describedby already set on the trigger", () => {
    render(
      <Tooltip id="described" content="content" hasAccessibleDescription>
        <button type="button" aria-describedby="external">
          trigger
        </button>
      </Tooltip>
    );
    expect(screen.getByRole("button", { name: "trigger" })).toHaveAttribute(
      "aria-describedby",
      "external described-description"
    );
  });

  it("Should describe the child itself when the trigger is a React component", () => {
    const Trigger = (props: React.ComponentProps<"button">) => <button type="button" {...props} />;
    render(
      <Tooltip id="described" content="content" hasAccessibleDescription>
        <Trigger>trigger</Trigger>
      </Tooltip>
    );
    expect(screen.getByRole("button", { name: "trigger" })).toHaveAttribute(
      "aria-describedby",
      "described-description"
    );
  });

  it("Should include the title in the description", () => {
    render(
      <Tooltip id="described" title="Title" content="content" hasAccessibleDescription>
        <button type="button">trigger</button>
      </Tooltip>
    );
    expect(document.getElementById("described-description")).toHaveTextContent("Title content");
  });

  it("Should derive a unique description id when no id prop is provided", () => {
    render(
      <>
        <Tooltip content="first" hasAccessibleDescription>
          <button type="button">first trigger</button>
        </Tooltip>
        <Tooltip content="second" hasAccessibleDescription>
          <button type="button">second trigger</button>
        </Tooltip>
      </>
    );
    const first = screen.getByRole("button", { name: "first trigger" }).getAttribute("aria-describedby");
    const second = screen.getByRole("button", { name: "second trigger" }).getAttribute("aria-describedby");
    expect(first).toBeTruthy();
    expect(second).not.toBe(first);
    expect(document.getElementById(first)).toHaveTextContent("first");
    expect(document.getElementById(second)).toHaveTextContent("second");
  });
});
