import { type MutableRefObject, useState } from "react";
import { type ListItemElement } from "../../ListItem/ListItem.types";
import { type ListElement } from "../List.types";
import { useIsomorphicLayoutEffect } from "@vibe/shared";

let listIdCounter = 0;
export const generateListId = () => {
  return `list-${listIdCounter++}`;
};

const VALID_ROLES = ["option", "listitem", "menuitem", "tab", "treeitem"];
const LINK_ROLE = "link";

export const useListId = (id: string) => {
  const [listId, setListId] = useState<string>();
  useIsomorphicLayoutEffect(() => {
    setListId(id || generateListId());
  }, [id]);
  return listId;
};

export const getListItemIdByIndex = (childrenRefs: MutableRefObject<HTMLElement[]>, index: number): string => {
  return childrenRefs.current[index]?.id;
};

export const getListItemIndexById = (childrenRefs: MutableRefObject<HTMLElement[]>, id: string): number => {
  return childrenRefs.current.findIndex(child => child?.id === id);
};

export const getListItemComponentType = (listComponent: ListElement): ListItemElement => {
  switch (listComponent) {
    case "ul":
    case "ol":
      return "li";
    case "nav":
      return "a";
    default:
      return "div";
  }
};

export const isListItem = (element: HTMLElement, allowLinkRole = false) => {
  if (!element || !(element instanceof HTMLElement)) {
    return false;
  }
  const role = element.getAttribute("role");
  return VALID_ROLES.includes(role) || (allowLinkRole && role === LINK_ROLE);
};

export const getNextListItemIndex = (
  currentIndex: number,
  childrenRefs: MutableRefObject<HTMLElement[]>,
  allowLinkRole = false
) => {
  while (currentIndex < childrenRefs.current.length - 1) {
    const child = childrenRefs.current[++currentIndex];
    if (isListItem(child, allowLinkRole)) {
      return currentIndex;
    }
  }
  return undefined;
};

export const getPrevListItemIndex = (
  currentIndex: number,
  childrenRefs: MutableRefObject<HTMLElement[]>,
  allowLinkRole = false
) => {
  while (currentIndex > 0) {
    const child = childrenRefs.current[--currentIndex];
    if (isListItem(child, allowLinkRole)) {
      return currentIndex;
    }
  }
  return undefined;
};
