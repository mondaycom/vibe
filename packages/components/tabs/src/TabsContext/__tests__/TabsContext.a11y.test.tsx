import { afterEach, describe, it, expect } from "vitest";
import React from "react";
import { render, screen, cleanup, fireEvent } from "@testing-library/react";
import TabsContext from "../TabsContext";
import TabPanel from "../../TabPanel/TabPanel";
import TabPanels from "../../TabPanels/TabPanels";
import Tab from "../../Tab/Tab";
import TabList from "../../TabList/TabList";

describe("Tabs accessibility", () => {
  afterEach(() => {
    cleanup();
  });

  describe("TabList accessible name", () => {
    it("has no accessible name attributes by default", () => {
      render(
        <TabList>
          <Tab>First</Tab>
        </TabList>
      );
      const tablist = screen.getByRole("tablist");
      expect(tablist).not.toHaveAttribute("aria-label");
      expect(tablist).not.toHaveAttribute("aria-labelledby");
    });

    it("applies aria-label to the tablist element, not the wrapper", () => {
      render(
        <TabList id="list" aria-label="Invite type">
          <Tab>First</Tab>
        </TabList>
      );
      const tablist = screen.getByRole("tablist", { name: "Invite type" });
      expect(tablist.tagName).toBe("UL");
      expect(tablist.parentElement).toHaveAttribute("id", "list");
      expect(tablist.parentElement).not.toHaveAttribute("aria-label");
    });

    it("applies aria-labelledby to the tablist element", () => {
      render(
        <>
          <h2 id="heading">Invite to board</h2>
          <TabList aria-labelledby="heading">
            <Tab>First</Tab>
          </TabList>
        </>
      );
      expect(screen.getByRole("tablist", { name: "Invite to board" })).toHaveAttribute("aria-labelledby", "heading");
    });
  });

  describe("TabPanel labelling", () => {
    const renderTabs = (panelProps: { "aria-labelledby"?: string } = {}) =>
      render(
        <TabsContext>
          <TabList>
            <Tab id="tab-people">People</Tab>
            <Tab id="tab-agents">Agents</Tab>
          </TabList>
          <TabPanels>
            <TabPanel id="panel-people" {...panelProps}>
              People content
            </TabPanel>
            <TabPanel id="panel-agents">Agents content</TabPanel>
          </TabPanels>
        </TabsContext>
      );

    it("defaults the panel's aria-labelledby to its tab's id", () => {
      renderTabs();
      const panel = screen.getByRole("tabpanel", { name: "People" });
      expect(panel).toHaveAttribute("aria-labelledby", "tab-people");
    });

    it("follows the active tab", () => {
      renderTabs();
      fireEvent.click(screen.getByRole("tab", { name: "Agents" }));
      expect(screen.getByRole("tabpanel", { name: "Agents" })).toHaveAttribute("aria-labelledby", "tab-agents");
    });

    it("keeps an explicit aria-labelledby on the panel", () => {
      renderTabs({ "aria-labelledby": "custom-label" });
      expect(screen.getByRole("tabpanel")).toHaveAttribute("aria-labelledby", "custom-label");
    });

    it("does not set aria-labelledby when tabs have no id", () => {
      render(
        <TabsContext>
          <TabList>
            <Tab>First</Tab>
          </TabList>
          <TabPanels>
            <TabPanel id="panel-first">First content</TabPanel>
          </TabPanels>
        </TabsContext>
      );
      expect(screen.getByRole("tabpanel")).not.toHaveAttribute("aria-labelledby");
    });

    it("accepts aria-labelledby on a standalone TabPanel", () => {
      render(<TabPanel aria-labelledby="external-tab">Content</TabPanel>);
      expect(screen.getByRole("tabpanel")).toHaveAttribute("aria-labelledby", "external-tab");
    });
  });
});
