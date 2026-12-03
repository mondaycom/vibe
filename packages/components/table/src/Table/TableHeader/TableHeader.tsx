import React, { forwardRef } from "react";
import { type VibeComponentProps, getTestId, ComponentDefaultTestId, useMergeRef } from "@vibe/shared";
import styles from "./TableHeader.module.scss";
import { type TableHeaderCellProps } from "../TableHeaderCell/TableHeaderCell";
import cx from "classnames";
import { useTable } from "../context/TableContext/TableContext";

export interface TableHeaderProps extends VibeComponentProps {
  /**
   * The child elements inside the table header, typically `<TableHeaderCell />` components.
   */
  children?: React.ReactElement<TableHeaderCellProps> | React.ReactElement<TableHeaderCellProps>[];
  /**
   * When true, wraps the header cells in an element with `role="row"`, so the header exposes a valid
   * rowgroup > row > columnheader structure to assistive technologies (WCAG 1.3.1).
   * Defaults to false, which keeps the current DOM structure.
   */
  hasHeaderRow?: boolean;
}

const TableHeader = forwardRef(
  (
    { id, className, "data-testid": dataTestId, children, hasHeaderRow = false }: TableHeaderProps,
    ref: React.ForwardedRef<HTMLDivElement>
  ) => {
    const { headRef, onHeadScroll, isVirtualized } = useTable();
    const mergedRef = useMergeRef(headRef, ref);

    return (
      <div
        ref={mergedRef}
        id={id}
        className={cx(
          styles.tableHeader,
          { [styles.virtualized]: isVirtualized, [styles.hasHeaderRow]: hasHeaderRow },
          className
        )}
        data-testid={dataTestId || getTestId(ComponentDefaultTestId.TABLE_HEADER, id)}
        role="rowgroup"
        onScroll={onHeadScroll}
      >
        {hasHeaderRow ? (
          <div className={styles.headerRow} role="row">
            {children}
          </div>
        ) : (
          children
        )}
      </div>
    );
  }
);

export default TableHeader;
