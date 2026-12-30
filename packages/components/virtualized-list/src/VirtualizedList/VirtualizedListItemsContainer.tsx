import React, { createContext, forwardRef, useContext } from "react";

type ItemsContainerAriaProps = { role?: string; "aria-label"?: string };

export const ItemsContainerAriaContext = createContext<ItemsContainerAriaProps>({});

/**
 * react-window `innerElementType`: the direct parent of the rendered items.
 * It reads `role` and `aria-label` from context so it can stay one stable component type;
 * a new type would make react-window remount every item whenever the label changes.
 */
export const VirtualizedListItemsContainer = forwardRef<HTMLDivElement, { children?: React.ReactNode }>(
  ({ children, ...rest }, ref) => {
    const ariaProps = useContext(ItemsContainerAriaContext);
    return (
      <div ref={ref} {...rest} {...ariaProps}>
        {children}
      </div>
    );
  }
);
