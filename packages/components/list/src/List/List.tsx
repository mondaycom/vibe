import cx from "classnames";
import React, {
  type AriaAttributes,
  type AriaRole,
  type CSSProperties,
  forwardRef,
  type ReactElement,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState
} from "react";
import {
  useMergeRef,
  useKeyEvent,
  keyCodes,
  UP_DOWN_ARROWS,
  type VibeComponentProps,
  ComponentDefaultTestId,
  getTestId,
  ComponentVibeId
} from "@vibe/shared";
import { VirtualizedListItems } from "./VirtualizedListItems/VirtualizedListItems";
import { type ListItemProps } from "../ListItem/ListItem";
import { type ListTitleProps } from "../ListTitle/ListTitle";
import ListGroup from "../ListGroup/ListGroup";
import { type ListGroupProps } from "../ListGroup/ListGroup.types";
import { type ListElement } from "./List.types";
import { ListContext } from "./utils/ListContext";
import {
  getListItemComponentType,
  getListItemIdByIndex,
  getListItemIndexById,
  getNextListItemIndex,
  getPrevListItemIndex,
  isListItem,
  useListId
} from "./utils/ListUtils";
import styles from "./List.module.scss";

export interface ListProps extends VibeComponentProps {
  /**
   * The wrapping component for the list.
   */
  component?: ListElement;
  /**
   * The ARIA label describing the list.
   */
  "aria-label"?: string;
  /**
   * The ID of an element that describes the list.
   */
  "aria-describedby"?: string;
  /**
   * The ID of an element controlled by the list.
   */
  "aria-controls"?: AriaAttributes["aria-controls"];
  /**
   * The child elements inside the list. Use ListGroup to split items into labelled groups that share one
   * keyboard navigation sequence. ListGroup isn't supported with `renderOnlyVisibleItems`.
   */
  children?:
    | ReactElement<ListItemProps | ListTitleProps | ListGroupProps>
    | ReactElement<ListItemProps | ListTitleProps | ListGroupProps>[];
  /**
   * If true, uses a virtualized list to render only visible items for performance optimization.
   */
  renderOnlyVisibleItems?: boolean;
  /**
   * Custom inline styles applied to the list.
   */
  style?: CSSProperties;
  /**
   * The ARIA role of the list.
   */
  role?: AriaRole;
  /**
   * If true, items rendered with `role="link"` participate in keyboard navigation, and each item's own
   * `component` is preserved instead of being derived from the list's `component`. Enables accessible
   * navigation lists whose rows are links (WCAG 4.1.2). Defaults to false to preserve existing behavior.
   */
  isLinkNavigable?: boolean;
}

const List = forwardRef(
  (
    {
      className,
      id,
      component = "ul",
      children,
      "aria-label": ariaLabel,
      "aria-describedby": ariaDescribedBy,
      "aria-controls": ariaControls,
      renderOnlyVisibleItems = false,
      style,
      role = "listbox",
      isLinkNavigable = false,
      "data-testid": dataTestId
    }: ListProps,
    ref: React.ForwardedRef<HTMLElement>
  ) => {
    const componentRef = useRef(null);
    const mergedRef = useMergeRef(ref, componentRef);
    const childrenRefs: React.MutableRefObject<HTMLElement[]> = useRef([]);

    const overrideId = useListId(id);
    const [focusIndex, setFocusIndex] = useState(0);
    const Component = component;

    const updateFocusedItem = useCallback(
      (id: string) => {
        setFocusIndex(getListItemIndexById(childrenRefs, id));
        // Link items are focused directly via the roving tabindex, so aria-activedescendant would be both
        // redundant and invalid on the list/navigation container roles such items require.
        if (!isLinkNavigable) {
          componentRef?.current?.setAttribute("aria-activedescendant", id);
        }
      },
      [isLinkNavigable]
    );

    const onUpDownArrows = useCallback(
      (event: KeyboardEvent) => {
        if (renderOnlyVisibleItems) {
          return;
        }
        event.preventDefault();

        const isUpKey = event.key === keyCodes.UP_ARROW;
        const isDownKey = event.key === keyCodes.DOWN_ARROW;
        let overrideFocusIndex = undefined;

        if (isDownKey && focusIndex + 1 < childrenRefs.current.length) {
          overrideFocusIndex = getNextListItemIndex(focusIndex, childrenRefs, isLinkNavigable);
        } else if (isUpKey && focusIndex > 0) {
          overrideFocusIndex = getPrevListItemIndex(focusIndex, childrenRefs, isLinkNavigable);
        }
        if (overrideFocusIndex !== undefined) {
          updateFocusedItem(getListItemIdByIndex(childrenRefs, overrideFocusIndex));
          childrenRefs.current[overrideFocusIndex].focus();
        }
      },
      [focusIndex, renderOnlyVisibleItems, updateFocusedItem, isLinkNavigable]
    );

    useKeyEvent({
      keys: UP_DOWN_ARROWS,
      callback: onUpDownArrows,
      ref: componentRef
    });

    useEffect(() => {
      const selectedItemIndex = childrenRefs.current.findIndex(
        child =>
          child instanceof HTMLElement &&
          isListItem(child, isLinkNavigable) &&
          child?.getAttribute("aria-selected") === "true"
      );
      if (selectedItemIndex !== -1) {
        updateFocusedItem(getListItemIdByIndex(childrenRefs, selectedItemIndex));
      } else {
        const firstFocusableIndex = childrenRefs.current.findIndex(child => isListItem(child, isLinkNavigable));
        if (firstFocusableIndex !== -1) {
          updateFocusedItem(getListItemIdByIndex(childrenRefs, firstFocusableIndex));
        }
      }
      // overrideId resolves after the first render; rerun so aria-activedescendant points at the real item id.
    }, [updateFocusedItem, isLinkNavigable, overrideId]);

    const overrideChildren = useMemo(() => {
      let override: ReactElement | ReactElement[] = Array.isArray(children) ? children : [children];
      if (renderOnlyVisibleItems) {
        override = <VirtualizedListItems>{override}</VirtualizedListItems>;
      } else {
        childrenRefs.current = childrenRefs.current.slice(0, override.length);
        let itemIndex = 0;
        const enrichItem = (child: ReactElement) => {
          const index = itemIndex++;
          if (!React.isValidElement(child)) {
            return child;
          }
          const childProps = child.props as ListItemProps;
          const id = childProps.id || `${overrideId}-item-${index}`;
          const currentRef = childrenRefs.current[index];
          const isFocusableItem =
            currentRef === undefined || currentRef === null || isListItem(currentRef, isLinkNavigable);
          return React.cloneElement(child, {
            // @ts-ignore not sure how to deal with ref here
            ref: ref => (childrenRefs.current[index] = ref),
            tabIndex: focusIndex === index && isFocusableItem ? 0 : -1,
            id,
            component:
              isLinkNavigable && childProps.component ? childProps.component : getListItemComponentType(component),
            role: childProps.role
          });
        };
        override = React.Children.map(override, (child, childIndex) => {
          if (!React.isValidElement(child) || child.type !== ListGroup) {
            return enrichItem(child);
          }
          const groupProps = child.props as ListGroupProps;
          return React.cloneElement(child as ReactElement<ListGroupProps>, {
            id: groupProps.id || `${overrideId}-group-${childIndex}`,
            component: getListItemComponentType(component),
            children: React.Children.map(groupProps.children, enrichItem)
          });
        });
      }

      return override;
    }, [children, component, focusIndex, overrideId, renderOnlyVisibleItems, isLinkNavigable]);

    return (
      <ListContext.Provider value={{ updateFocusedItem }}>
        <Component
          data-testid={dataTestId || getTestId(ComponentDefaultTestId.LIST, id)}
          data-vibe={ComponentVibeId.LIST}
          ref={mergedRef}
          style={style}
          className={cx(styles.list, className)}
          id={overrideId}
          aria-label={ariaLabel}
          aria-describedby={ariaDescribedBy}
          aria-controls={ariaControls}
          tabIndex={-1}
          role={role}
        >
          {overrideChildren}
        </Component>
      </ListContext.Provider>
    );
  }
);

export default List;
