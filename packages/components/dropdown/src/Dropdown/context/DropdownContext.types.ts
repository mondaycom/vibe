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
    | "isOptionSelectionAnnounced"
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
  /** Id of the helper text element, linked to the combobox/trigger via aria-describedby. */
  helperTextId?: string;
  lazyRootProps?: DropdownLazyRootProps;
  /** Text for the selection live region. Empty when the consumer has not opted in. */
  selectionAnnouncement?: string;
}
