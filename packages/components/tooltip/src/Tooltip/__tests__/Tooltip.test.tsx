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
    await waitFor(() => screen.getByRole("tooltip"));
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
  it("Should describe the focused trigger with the tooltip content", () => {
    render(
      <Tooltip id="described" content="content">
        <button type="button">trigger</button>
      </Tooltip>
    );
    const trigger = screen.getByRole("button", { name: "trigger" });
    expect(trigger).not.toHaveAttribute("aria-describedby");
    fireEvent.focus(trigger);
    expect(trigger).toHaveAccessibleDescription("content");
  });

  it("Should stop describing the trigger on blur", () => {
    render(
      <Tooltip id="described" content="content">
        <button type="button">trigger</button>
      </Tooltip>
    );
    const trigger = screen.getByRole("button", { name: "trigger" });
    fireEvent.focus(trigger);
    fireEvent.blur(trigger);
    expect(trigger).not.toHaveAttribute("aria-describedby");
    expect(screen.queryByText("content")).not.toBeInTheDocument();
  });

  it("Should expose the shown tooltip container with role tooltip and the id prop", () => {
    render(
      <Tooltip id="described" content="content" shouldShowOnMount>
        <button type="button">trigger</button>
      </Tooltip>
    );
    expect(screen.getByRole("tooltip")).toHaveAttribute("id", "described");
  });

  it("Should merge the description into an aria-describedby already set on the trigger", () => {
    render(
      <>
        <span id="external">external</span>
        <Tooltip id="described" content="content">
          <button type="button" aria-describedby="external">
            trigger
          </button>
        </Tooltip>
      </>
    );
    const trigger = screen.getByRole("button", { name: "trigger" });
    fireEvent.focus(trigger);
    expect(trigger).toHaveAccessibleDescription("external content");
  });

  it("Should describe the child itself when the trigger is a React component", () => {
    const Trigger = (props: React.ComponentProps<"button">) => <button type="button" {...props} />;
    render(
      <Tooltip id="described" content="content">
        <Trigger>trigger</Trigger>
      </Tooltip>
    );
    const trigger = screen.getByRole("button", { name: "trigger" });
    fireEvent.focus(trigger);
    expect(trigger).toHaveAccessibleDescription("content");
  });

  it("Should include the title in the description", () => {
    render(
      <Tooltip id="described" title="Title" content="content">
        <button type="button">trigger</button>
      </Tooltip>
    );
    const trigger = screen.getByRole("button", { name: "trigger" });
    fireEvent.focus(trigger);
    expect(trigger).toHaveAccessibleDescription("Title content");
  });

  it("Shouldn't describe the trigger when the tooltip is disabled", () => {
    render(
      <Tooltip id="described" content="content" disable>
        <button type="button">trigger</button>
      </Tooltip>
    );
    const trigger = screen.getByRole("button", { name: "trigger" });
    fireEvent.focus(trigger);
    expect(trigger).not.toHaveAttribute("aria-describedby");
  });

  it("Shouldn't describe the trigger with content that repeats its aria-label", () => {
    render(
      <Tooltip id="described" content="Delete">
        <button type="button" aria-label="Delete" />
      </Tooltip>
    );
    const trigger = screen.getByRole("button", { name: "Delete" });
    fireEvent.focus(trigger);
    expect(trigger).not.toHaveAttribute("aria-describedby");
  });

  it("Shouldn't describe the trigger with content that repeats its aria-label when there are several children", () => {
    render(
      <Tooltip id="described" content="Delete">
        <button type="button" aria-label="Delete" />
        {null}
      </Tooltip>
    );
    const trigger = screen.getByRole("button", { name: "Delete" });
    fireEvent.focus(trigger);
    expect(trigger).not.toHaveAttribute("aria-describedby");
  });

  it("Shouldn't describe the trigger with content that repeats its aria-valuetext", () => {
    render(
      <Tooltip id="described" content="20%">
        <div role="slider" tabIndex={0} aria-label="Volume" aria-valuenow={20} aria-valuetext="20%" />
      </Tooltip>
    );
    const trigger = screen.getByRole("slider", { name: "Volume" });
    fireEvent.focus(trigger);
    expect(trigger).not.toHaveAttribute("aria-describedby");
  });

  it("Shouldn't describe the trigger with element content", () => {
    render(
      <Tooltip id="described" content={<span>content</span>}>
        <button type="button">trigger</button>
      </Tooltip>
    );
    const trigger = screen.getByRole("button", { name: "trigger" });
    fireEvent.focus(trigger);
    expect(trigger).not.toHaveAttribute("aria-describedby");
  });

  it("Should derive a unique description id when no id prop is provided", () => {
    render(
      <>
        <Tooltip content="first">
          <button type="button">first trigger</button>
        </Tooltip>
        <Tooltip content="second">
          <button type="button">second trigger</button>
        </Tooltip>
      </>
    );
    const first = screen.getByRole("button", { name: "first trigger" });
    const second = screen.getByRole("button", { name: "second trigger" });
    fireEvent.focus(first);
    fireEvent.focus(second);
    expect(first.getAttribute("aria-describedby")).not.toBe(second.getAttribute("aria-describedby"));
    expect(first).toHaveAccessibleDescription("first");
    expect(second).toHaveAccessibleDescription("second");
  });
});
