import React, { forwardRef, useCallback, useState } from "react";
import {
  useIsomorphicLayoutEffect,
  type CONTENT_COLORS_VALUES,
  type VibeComponentProps,
  type ColorStyle
} from "@vibe/shared";
import { useGridKeyboardNavigation } from "@vibe/a11y";
import ColorPickerItemComponent from "../ColorPickerItemComponent/ColorPickerItemComponent";
import {
  type ColorPickerArrayValueOnly,
  type ColorPickerValueOnly,
  type ColorShapes,
  type ColorPickerSizes
} from "../../ColorPicker.types";
import { type SubIcon } from "@vibe/icon";
import { DEFAULT_COLORS_LIST_ARIA_LABEL } from "../../ColorPickerConstants";
import styles from "./ColorPickerColorsGrid.module.scss";

let colorPickerGridIdCounter = 0;
const generateColorPickerGridId = () => `color-picker-grid-${colorPickerGridIdCounter++}`;

const useColorPickerGridId = (id: string) => {
  const [gridId, setGridId] = useState<string>();
  useIsomorphicLayoutEffect(() => {
    setGridId(id || generateColorPickerGridId());
  }, [id]);
  return gridId;
};

const formatColorNameForTooltip = (color: ColorPickerValueOnly) => {
  return color.replace(/-|_/g, " ").replace(/(?:^|\s)\S/g, function (a) {
    return a.toUpperCase();
  });
};

const calculateColorTooltip = (
  color: ColorPickerValueOnly,
  tooltipContentByColor?: Partial<Record<CONTENT_COLORS_VALUES, string> & Record<string, string>>
) => {
  if (tooltipContentByColor && tooltipContentByColor[color]) {
    return tooltipContentByColor[color];
  } else {
    return formatColorNameForTooltip(color);
  }
};

export interface ColorPickerColorsGridProps extends VibeComponentProps {
  /**
   * Callback fired when a color is clicked.
   */
  onColorClicked?: (color: ColorPickerValueOnly) => void;
  /**
   * The list of colors to be displayed.
   */
  colorsToRender?: ColorPickerArrayValueOnly;
  /**
   * Icon displayed as an indicator inside the color.
   */
  ColorIndicatorIcon?: SubIcon;
  /**
   * Icon displayed when a color is selected.
   */
  SelectedIndicatorIcon?: SubIcon;
  /**
   * The style applied to the colors.
   */
  colorStyle?: ColorStyle;
  /**
   * The currently selected color or colors.
   */
  value?: string | string[];
  /**
   * If true, renders the color indicator without a background.
   */
  shouldRenderIndicatorWithoutBackground?: boolean;
  /**
   * The size of the color items.
   */
  colorSize?: ColorPickerSizes;
  /**
   * The number of colors per row.
   */
  numberOfColorsInLine?: number;
  /**
   * Custom tooltip content for specific colors.
   */
  tooltipContentByColor?: Partial<Record<CONTENT_COLORS_VALUES, string> & Record<string, string>>;
  /**
   * If true, the first color is focused when the component mounts.
   */
  focusOnMount?: boolean;
  /**
   * The shape of the color items.
   */
  colorShape?: ColorShapes;
  /**
   * If true, displays a tooltip with the color name.
   */
  showColorNameTooltip?: boolean;
  /**
   * If true, the colors list is exposed as a multi-selectable listbox.
   */
  isMultiselect?: boolean;
  /**
   * The accessible name of the colors list. Defaults to "Color picker" unless `aria-labelledby` is set.
   */
  "aria-label"?: string;
  /**
   * The ID of the element that labels the colors list.
   */
  "aria-labelledby"?: string;
}

const ColorPickerColorsGrid = forwardRef(
  (
    {
      onColorClicked,
      colorsToRender,
      numberOfColorsInLine,
      focusOnMount,
      value,
      colorStyle,
      ColorIndicatorIcon,
      shouldRenderIndicatorWithoutBackground,
      SelectedIndicatorIcon,
      colorSize,
      tooltipContentByColor,
      colorShape,
      showColorNameTooltip: showColorNameTooltip,
      isMultiselect,
      "aria-label": ariaLabel,
      "aria-labelledby": ariaLabelledby,
      id,
      "data-testid": dataTestId
    }: ColorPickerColorsGridProps,
    ref: React.ForwardedRef<HTMLUListElement>
  ) => {
    const getItemByIndex = useCallback((index: number) => colorsToRender[index], [colorsToRender]);

    const { activeIndex, onSelectionAction } = useGridKeyboardNavigation({
      focusOnMount,
      ref: ref as React.MutableRefObject<HTMLUListElement>,
      onItemClicked: onColorClicked,
      itemsCount: colorsToRender.length,
      numberOfItemsInLine: numberOfColorsInLine,
      entryFocusStrategy: "first",
      getItemByIndex
    });

    const gridId = useColorPickerGridId(id);
    const getColorItemId = (index: number) => (gridId ? `${gridId}-item-${index}` : undefined);
    const activeDescendantId = activeIndex >= 0 ? getColorItemId(activeIndex) : undefined;

    return (
      <ul
        className={styles.colorsGrid}
        ref={ref}
        tabIndex={0}
        id={id}
        data-testid={dataTestId}
        role="listbox"
        aria-label={ariaLabel || (ariaLabelledby ? undefined : DEFAULT_COLORS_LIST_ARIA_LABEL)}
        aria-labelledby={ariaLabelledby}
        aria-multiselectable={isMultiselect || undefined}
        aria-activedescendant={activeDescendantId}
      >
        {colorsToRender.map((color, index) => {
          return (
            <ColorPickerItemComponent
              key={color}
              id={getColorItemId(index)}
              color={color}
              colorAriaLabel={calculateColorTooltip(color, tooltipContentByColor)}
              onColorClicked={() => onSelectionAction(index)}
              shouldRenderIndicatorWithoutBackground={ColorIndicatorIcon && shouldRenderIndicatorWithoutBackground}
              colorStyle={colorStyle}
              ColorIndicatorIcon={ColorIndicatorIcon}
              SelectedIndicatorIcon={SelectedIndicatorIcon}
              isSelected={Array.isArray(value) ? value.includes(color) : value === color}
              isActive={index === activeIndex}
              colorSize={colorSize}
              tooltipContent={showColorNameTooltip ? calculateColorTooltip(color, tooltipContentByColor) : undefined}
              colorShape={colorShape}
            />
          );
        })}
      </ul>
    );
  }
);

export default ColorPickerColorsGrid;
