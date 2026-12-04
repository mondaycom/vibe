import { type DropdownListGroup } from "../components/DropdownBaseList/DropdownBaseList.types";
import { type BaseItemData } from "@vibe/base-list";
import { type BaseDropdownProps, type DropdownLazyRootProps } from "../Dropdown.types";
import { type TooltipProps } from "@vibe/tooltip";

type PropGetter = (options?: any) => Record<string, any>;
type ItemPropGetter<Item> = (options: { item: Item; index: number }) => Record<string, any>;

type InheritedDropdownProps<Item extends BaseItemData<Record<string, unknown>>> = Partial<
  Pick<
    BaseDropdownProps<Item>,
    | "label"
    | "required"
    | "className"
    | "id"
    | "aria-label"
    | "data-testid"
    | "error"
    | "helperText"
    | "dir"
    | "searchable"
    | "searchPlacement"
    | "multi"
    | "multiline"
    | "disabled"
    | "readOnly"
    | "size"
    | "optionRenderer"
    | "valueRenderer"
    | "inlineSelectedValue"
    | "menuRenderer"
    | "noOptionsMessage"
    | "placeholder"
    | "withGroupDivider"
    | "stickyGroupTitle"
    | "maxMenuHeight"
    | "clearable"
    | "autoFocus"
    | "inputAriaLabel"
    | "menuAriaLabel"
    | "clearAriaLabel"
    | "closeMenuOnSelect"
    | "menuWrapperClassName"
    | "loading"
    | "minVisibleCount"
    | "boxMode"
    | "borderless"
    | "onFocus"
    | "onBlur"
    | "onKeyDown"
    | "onScroll"
    | "onClear"
  >
>;

export interface DropdownContextProps<Item extends BaseItemData<Record<string, unknown>> = any>
  extends InheritedDropdownProps<Item> {
  label?: string;
  isOpen: boolean;
  inputValue: string | null;
  highlightedIndex: number | null;
  selectedItem?: Item | null | undefined;
  selectedItems?: Item[];
  filteredOptions?: DropdownListGroup<Item>[];
  tooltipProps?: Partial<TooltipProps>;

  getToggleButtonProps: PropGetter;
  getLabelProps: PropGetter;
  getMenuProps: PropGetter;
  getInputProps?: PropGetter;
  getItemProps: ItemPropGetter<Item>;
  getDropdownProps?: PropGetter;

  reset: () => void;
  toggleMenu: () => void;
  contextOnClear: () => void;
  contextOnOptionRemove?: (option: Item) => void;

  addSelectedItem?: (item: Item) => void;
  removeSelectedItem?: (item: Item) => void;
  getSelectedItemProps?: (options: { selectedItem: any; index: number }) => Record<string, any>;
  isFocused?: boolean;
  interactiveChips?: boolean;
  /** True when the search input is rendered inside the menu instead of the trigger (`searchPlacement="menu"`). */
  searchInMenu?: boolean;
  /** Moves focus to the trigger (toggle button). Used by the menu search to keep a natural tab order. */
  focusTrigger?: () => void;
  /** True while the user is navigating with the keyboard, so the highlighted option gets a visible focus indicator. */
  isKeyboardNavigation?: boolean;
  /** Id of the helper text element, linked to the combobox/trigger via aria-describedby. */
  helperTextId?: string;
  lazyRootProps?: DropdownLazyRootProps;
}
