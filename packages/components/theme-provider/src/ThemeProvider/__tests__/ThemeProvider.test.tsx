import { describe, it, expect } from "vitest";
import { generateThemeCssOverride } from "../ThemeProviderUtils";
import { render } from "@testing-library/react";
import React from "react";
import { ThemeProvider } from "../../index";
import { Button } from "@vibe/button";
import { Flex } from "@vibe/layout";

const THEME_NAME = "test-theme-name";
const ADDITIONAL_STRING_SELECTOR = "test-random-string-selector";

describe("ThemeProvider tests", () => {
  it("renders children correctly", () => {
    const themeConfig = {
      name: THEME_NAME
    };
    const { getByTestId } = render(
      <ThemeProvider themeConfig={themeConfig} themeClassSpecifier={ADDITIONAL_STRING_SELECTOR}>
        <Flex data-testid={"container"}>
          <Button data-testid={"button"} />
        </Flex>
      </ThemeProvider>
    );

    const container = getByTestId("container");
    const button = getByTestId("button");
    expect(container).toBeInTheDocument();
    expect(container.parentElement).toHaveClass(themeConfig.name);
    expect(button).toBeInTheDocument();
  });

  it("renders children correctly with empty theme", () => {
    const themeConfig = null;
    const { getByTestId } = render(
      <ThemeProvider themeConfig={themeConfig} themeClassSpecifier={ADDITIONAL_STRING_SELECTOR}>
        <Flex data-testid={"container"}>
          <Button data-testid={"button"} />
        </Flex>
      </ThemeProvider>
    );

    const container = getByTestId("container");
    const button = getByTestId("button");
    expect(container).toBeInTheDocument();
    expect(button).toBeInTheDocument();
  });

  describe("ThemeProviderUtils tests", () => {
    it("theme with no colors", () => {
      const themeConfig = {
        name: THEME_NAME
      };
      const css = generateThemeCssOverride(themeConfig, ADDITIONAL_STRING_SELECTOR);
      expect(css).toBeNull();
    });

    it("theme with empty colors", () => {
      const themeConfig = {
        name: THEME_NAME,
        colors: {}
      };
      const css = generateThemeCssOverride(themeConfig, ADDITIONAL_STRING_SELECTOR);
      expect(css).toBe("");
    });

    it("theme with only one override", () => {
      const themeConfig = {
        name: THEME_NAME,
        colors: {
          light: {
            "primary-color": "#d14900"
          }
        }
      };
      const css = generateThemeCssOverride(themeConfig, ADDITIONAL_STRING_SELECTOR);
      expect(css)
        .toBe(`.light-app-theme .${ADDITIONAL_STRING_SELECTOR}.${themeConfig.name} {--primary-color: #d14900;--accent-color: #d14900;}
`);
    });

    it("basic theme", () => {
      const themeConfig = {
        name: THEME_NAME,
        colors: {
          light: {
            "primary-color": "#d14900",
            "primary-hover-color": "#ad4005",
            "primary-selected-color": "#f8dccf",
            "primary-selected-hover-color": "#f1d3c4"
          },
          dark: {
            "primary-color": "#d14901",
            "primary-hover-color": "#ad4006",
            "primary-selected-color": "#6d2702",
            "primary-selected-hover-color": "#491b03"
          },
          black: {
            "primary-color": "#d14902",
            "primary-hover-color": "#ad4007",
            "primary-selected-color": "#6d2703",
            "primary-selected-hover-color": "#491b04"
          }
        }
      };
      const css = generateThemeCssOverride(themeConfig, ADDITIONAL_STRING_SELECTOR);
      expect(css).toBe(
        `.light-app-theme .${ADDITIONAL_STRING_SELECTOR}.${themeConfig.name} {--primary-color: #d14900;--primary-hover-color: #ad4005;--primary-selected-color: #f8dccf;--primary-selected-hover-color: #f1d3c4;--accent-color: #d14900;--accent-hover-color: #ad4005;--accent-selected-color: #f8dccf;}\n` +
          `.dark-app-theme .${ADDITIONAL_STRING_SELECTOR}.${themeConfig.name} {--primary-color: #d14901;--primary-hover-color: #ad4006;--primary-selected-color: #6d2702;--primary-selected-hover-color: #491b03;--accent-color: #d14901;--accent-hover-color: #ad4006;--accent-selected-color: #6d2702;}\n` +
          `.black-app-theme .${ADDITIONAL_STRING_SELECTOR}.${themeConfig.name} {--primary-color: #d14902;--primary-hover-color: #ad4007;--primary-selected-color: #6d2703;--primary-selected-hover-color: #491b04;--accent-color: #d14902;--accent-hover-color: #ad4007;--accent-selected-color: #6d2703;}\n`
      );
    });

    it("theme with custom classes and variables", () => {
      const themeConfig = {
        name: THEME_NAME,
        colors: {
          light: {
            "primary-color": "#d14900",
            "brand-colors": {
              "brand-color": "#ad4005",
              "custom-class": {
                "custom-value-override": "#da1234"
              }
            }
          }
        }
      };
      const css = generateThemeCssOverride(themeConfig, ADDITIONAL_STRING_SELECTOR);
      expect(css).toBe(
        `.light-app-theme .${ADDITIONAL_STRING_SELECTOR}.${themeConfig.name} {--primary-color: #d14900;--accent-color: #d14900;}\n` +
          `.light-app-theme .${ADDITIONAL_STRING_SELECTOR}.${themeConfig.name} .brand-colors {--brand-color: #ad4005;}\n` +
          `.light-app-theme .${ADDITIONAL_STRING_SELECTOR}.${themeConfig.name} .brand-colors .custom-class {--custom-value-override: #da1234;}\n`
      );
    });
    it("primary overrides carry over to the accent tokens, including text on primary", () => {
      const themeConfig = {
        name: THEME_NAME,
        colors: {
          light: {
            "primary-color": "#d14900",
            "text-color-on-primary": "#000000"
          }
        }
      };
      const css = generateThemeCssOverride(themeConfig, ADDITIONAL_STRING_SELECTOR);
      expect(css).toBe(
        `.light-app-theme .${ADDITIONAL_STRING_SELECTOR}.${themeConfig.name} {--primary-color: #d14900;--text-color-on-primary: #000000;--accent-color: #d14900;--text-color-on-accent: #000000;}\n`
      );
    });

    it("an explicit accent override wins over the primary carry-over", () => {
      const themeConfig = {
        name: THEME_NAME,
        colors: {
          light: {
            "primary-color": "#d14900",
            "accent-color": "#00a1ff"
          }
        }
      };
      const css = generateThemeCssOverride(themeConfig, ADDITIONAL_STRING_SELECTOR);
      expect(css).toBe(
        `.light-app-theme .${ADDITIONAL_STRING_SELECTOR}.${themeConfig.name} {--primary-color: #d14900;--accent-color: #00a1ff;}\n`
      );
    });

    it("brand overrides don't touch the accent tokens", () => {
      const themeConfig = {
        name: THEME_NAME,
        colors: {
          light: {
            "brand-color": "#ad4005"
          }
        }
      };
      const css = generateThemeCssOverride(themeConfig, ADDITIONAL_STRING_SELECTOR);
      expect(css).toBe(
        `.light-app-theme .${ADDITIONAL_STRING_SELECTOR}.${themeConfig.name} {--brand-color: #ad4005;}\n`
      );
    });
  });
});
