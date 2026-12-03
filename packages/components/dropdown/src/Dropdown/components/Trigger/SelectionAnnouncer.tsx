import React from "react";
import styles from "./Trigger.module.scss";

/**
 * Visually hidden live region announcing multi-select additions. Rendered outside the toggle button so
 * it never becomes part of the trigger's accessible name, never focusable, and always mounted while
 * opted in (an element inserted at the same time as its text is unreliably announced).
 */
const SelectionAnnouncer = ({ message }: { message: string }) => (
  <span role="status" aria-live="polite" aria-atomic="true" className={styles.visuallyHidden}>
    {message}
  </span>
);

export default SelectionAnnouncer;
