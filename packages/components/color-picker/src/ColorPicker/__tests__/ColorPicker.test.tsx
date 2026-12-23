import { vi, describe, it, expect } from "vitest";
import React from "react";
import renderer from "react-test-renderer";
import { render, fireEvent, act, screen } from "@testing-library/react";
import { difference as _difference } from "es-toolkit";
import ColorPicker from "../ColorPicker";
import { contentColors } from "@vibe/shared";
import ColorPickerColorsGrid from "../components/ColorPickerContent/ColorPickerColorsGrid";
import ColorPickerContent from "../components/ColorPickerContent/ColorPickerContent";

const formatColorName = (color: string) => color.replace(/-|_/g, " ").replace(/(?:^|\s)\S/g, a => a.toUpperCase());

it("renders correctly with empty props", () => {
  const tree = renderer.create(<ColorPicker />).toJSON();
  expect(tree).toMatchSnapshot();
});

vi.useFakeTimers();

describe("ColorPicker", () => {
  it("Should call onSave with color clicked value", () => {
    const colorToClick = contentColors[0];
    let clickedColorValue;
    const onSaveMock = vi.fn();

    const { getByLabelText } = render(
      <ColorPicker
        onSave={color => {
          onSaveMock();
          clickedColorValue = color;
        }}
      />
    );

    const colorElementToClick = getByLabelText(formatColorName(colorToClick));

    act(() => {
      fireEvent.click(colorElementToClick);
    });

    expect(onSaveMock.mock.calls.length).toBe(1);
    expect(clickedColorValue).toStrictEqual([colorToClick]);
  });

  it("Should call onSave with multiselect colors clicked values", () => {
    const colorToClick = contentColors[0];
    let clickedColorValue;
    const onSaveMock = vi.fn();

    const { getByLabelText } = render(
      <ColorPicker
        isMultiselect
        onSave={colors => {
          onSaveMock();
          clickedColorValue = colors;
        }}
      />
    );

    const colorElementToClick = getByLabelText(formatColorName(colorToClick));

    act(() => {
      fireEvent.click(colorElementToClick);
    });

    expect(onSaveMock.mock.calls.length).toBe(1);
    expect(clickedColorValue).toStrictEqual([colorToClick]);
  });

  it("should render only colors not in black list", () => {
    const blackListColors = contentColors.slice(0, 3);
    const restOfColors = _difference(contentColors, blackListColors);

    const { getByLabelText, queryByLabelText } = render(<ColorPicker isBlackListMode colorsList={blackListColors} />);

    blackListColors.forEach(color => expect(queryByLabelText(formatColorName(color))).toBeNull());
    const restOfColorsElements = restOfColors.map(color => getByLabelText(formatColorName(color)));

    expect(restOfColorsElements.length).toBe(restOfColors.length);
  });

  it("should render only colors in white list", () => {
    const whiteListColors = contentColors.slice(0, 3);
    const restOfColors = _difference(contentColors, whiteListColors);
    const { getByLabelText, queryByLabelText } = render(
      <ColorPicker isBlackListMode={false} colorsList={whiteListColors} />
    );

    const whiteListColorsElements = whiteListColors.map(color => getByLabelText(formatColorName(color)));
    restOfColors.forEach(color => expect(queryByLabelText(formatColorName(color))).toBeNull());

    expect(whiteListColorsElements.length).toBe(whiteListColors.length);
  });

  it("should render all colors if forceUseRawColorList is true and isBlackListMode is false", () => {
    const colorList = ["#abcdef", "#123456", "#234567"];
    const { getByLabelText } = render(<ColorPicker colorsList={colorList} forceUseRawColorList={true} />);

    const colorsElements = colorList.map(color => getByLabelText(color));

    expect(colorsElements.length).toBe(colorsElements.length);
  });

  it("should render all colors if forceUseRawColorList is true, even if isBlackListMode is true", () => {
    const colorList = ["#abcdef", "#123456", "#234567"];
    const { getByLabelText } = render(
      <ColorPicker colorsList={colorList} forceUseRawColorList={true} isBlackListMode={true} />
    );

    const colorsElements = colorList.map(color => getByLabelText(color));

    expect(colorsElements.length).toBe(colorsElements.length);
  });

  it("should render tooltip with color name if showColorNameTooltip is true", () => {
    const colorPicker = render(<ColorPicker showColorNameTooltip />);
    const colorNameTooltip = "Done Green";

    const component = colorPicker.getByLabelText(colorNameTooltip);
    act(() => {
      fireEvent.mouseOver(component);
    });
    vi.advanceTimersByTime(1000);
    const content = screen.getByText(colorNameTooltip);
    expect(content).toBeTruthy();
  });

  it("should render tooltip with the color name if showColorNameTooltip is true and forceUseRawColorList is true", () => {
    const colorName = "done-green";
    const colorNameTooltip = "Done Green";
    const colorList = [colorName];
    const colorPicker = render(<ColorPicker colorsList={colorList} showColorNameTooltip forceUseRawColorList />);

    const component = colorPicker.getByLabelText(colorNameTooltip);
    act(() => {
      fireEvent.mouseOver(component);
    });
    vi.advanceTimersByTime(1000);
    const content = screen.queryByText(colorNameTooltip);
    expect(content).toBeTruthy();
  });

  it("should render tooltip with tooltipContentByColor value if tooltipContentByColor of the color exist", () => {
    const colorName = "done-green";
    const colorNameTooltip = "Done Green";
    const contentByColorTooltip = "Custom tooltip";
    const tooltipContentByColor = { "done-green": contentByColorTooltip };
    const colorsToRender = [colorName];

    const colorPicker = render(
      <ColorPickerColorsGrid
        colorsToRender={colorsToRender}
        tooltipContentByColor={tooltipContentByColor}
        showColorNameTooltip
      />
    );

    // When tooltipContentByColor has a custom label, aria-label uses that custom value
    const component = colorPicker.getByLabelText(contentByColorTooltip);
    act(() => {
      fireEvent.mouseOver(component);
    });
    vi.advanceTimersByTime(1000);
    const contentByName = screen.queryByText(colorNameTooltip);
    const expected = screen.getByText(contentByColorTooltip);

    expect(contentByName).toBeNull();
    expect(expected).toBeTruthy();
  });
});

describe("ColorPicker accessibility", () => {
  it('should name the listbox "Color picker" and not mark it multi-selectable by default', () => {
    render(<ColorPicker />);
    const listbox = screen.getByRole("listbox", { name: "Color picker" });
    expect(listbox).not.toHaveAttribute("aria-labelledby");
    expect(listbox).not.toHaveAttribute("aria-multiselectable");
  });

  it("should name the listbox with aria-label", () => {
    render(<ColorPicker aria-label="Workspace icon color" />);
    expect(screen.getByRole("listbox", { name: "Workspace icon color" })).toBeInTheDocument();
  });

  it("should name the listbox with aria-labelledby", () => {
    render(
      <>
        <span id="color-picker-label">Board color</span>
        <ColorPicker aria-labelledby="color-picker-label" />
      </>
    );
    const listbox = screen.getByRole("listbox", { name: "Board color" });
    expect(listbox).not.toHaveAttribute("aria-label");
  });

  it("should name the listbox when ColorPickerContent is used directly", () => {
    render(<ColorPickerContent value="" onValueChange={vi.fn()} colorsList={[]} aria-label="Icon color" />);
    expect(screen.getByRole("listbox", { name: "Icon color" })).toBeInTheDocument();
  });

  it("should mark the listbox as multi-selectable when isMultiselect is set", () => {
    render(<ColorPicker isMultiselect />);
    expect(screen.getByRole("listbox")).toHaveAttribute("aria-multiselectable", "true");
  });

  it("should give each option the color name as its accessible name", () => {
    render(<ColorPicker />);
    contentColors.forEach(color =>
      expect(screen.getByRole("option", { name: formatColorName(color) })).toBeInTheDocument()
    );
  });

  it("should not pass literal strings as IDREFs to the dialog container", () => {
    render(<ColorPicker />);
    const dialog = screen.getByRole("dialog");
    expect(dialog.getAttribute("aria-labelledby") || null).toBeNull();
    expect(dialog.getAttribute("aria-describedby") || null).toBeNull();
  });
});
