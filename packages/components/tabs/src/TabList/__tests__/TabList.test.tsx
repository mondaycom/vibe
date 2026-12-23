import { vi, afterEach, describe, it, expect } from "vitest";
import React from "react";
import { render, fireEvent, screen, cleanup } from "@testing-library/react";
import TabList from "../TabList";
import Tab from "../../Tab/Tab";

const renderTabList = (activeTabId: number, onTabChange = vi.fn()) =>
  render(
    <TabList activeTabId={activeTabId} onTabChange={onTabChange}>
      <Tab>First</Tab>
      <Tab>Second</Tab>
      <Tab>Third</Tab>
    </TabList>
  );

const focusActiveTabAndPress = (key: string) => {
  const activeTab = screen.getByRole("tab", { selected: true });
  activeTab.focus();
  fireEvent.keyDown(activeTab, { key });
};

describe("TabList keyboard navigation", () => {
  afterEach(() => {
    cleanup();
  });

  it("should move focus to the next tab on the first ArrowRight when the first tab is active", () => {
    renderTabList(0);
    focusActiveTabAndPress("ArrowRight");
    expect(screen.getByRole("tab", { name: "Second" })).toHaveFocus();
  });

  it("should move focus from the active tab on the first ArrowRight when a later tab is active", () => {
    renderTabList(1);
    focusActiveTabAndPress("ArrowRight");
    expect(screen.getByRole("tab", { name: "Third" })).toHaveFocus();
  });

  it("should move focus to the previous tab on the first ArrowLeft when a later tab is active", () => {
    renderTabList(2);
    focusActiveTabAndPress("ArrowLeft");
    expect(screen.getByRole("tab", { name: "Second" })).toHaveFocus();
  });

  it("should wrap around on the first ArrowLeft when the first tab is active", () => {
    renderTabList(0);
    focusActiveTabAndPress("ArrowLeft");
    expect(screen.getByRole("tab", { name: "Third" })).toHaveFocus();
  });

  it("should keep moving on subsequent arrow presses", () => {
    renderTabList(0);
    focusActiveTabAndPress("ArrowRight");
    fireEvent.keyDown(screen.getByRole("tab", { name: "Second" }), { key: "ArrowRight" });
    expect(screen.getByRole("tab", { name: "Third" })).toHaveFocus();
  });

  it("should move the roving tabIndex with focus without activating the tab", () => {
    const onTabChange = vi.fn();
    renderTabList(0, onTabChange);
    focusActiveTabAndPress("ArrowRight");
    expect(screen.getByRole("tab", { name: "Second" })).toHaveAttribute("tabindex", "0");
    expect(screen.getByRole("tab", { name: "First" })).toHaveAttribute("tabindex", "-1");
    expect(screen.getByRole("tab", { name: "First" })).toHaveAttribute("aria-selected", "true");
    expect(onTabChange).not.toHaveBeenCalled();
  });
});
