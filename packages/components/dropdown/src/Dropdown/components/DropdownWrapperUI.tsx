import React, { useState } from "react";
import { DropdownContext } from "../context/DropdownContext";
import { type DropdownContextProps } from "../context/DropdownContext.types";
import DropdownPopup from "./DropdownPopup/DropdownPopup";
import DropdownBoxMode from "./DropdownBoxMode/DropdownBoxMode";
import { type BaseItemData } from "@vibe/base-list";
import DropdownBase from "./DropdownBase/DropdownBase";
import DropdownStaticTrigger from "./DropdownStaticTrigger/DropdownStaticTrigger";
import { isSearchInMenu } from "../utils/dropdownUtils";

interface DropdownWrapperUIProps<Item extends BaseItemData<Record<string, unknown>>> {
  contextValue: DropdownContextProps<Item>;
  dropdownRef: React.Ref<HTMLDivElement>;
  isStatic?: boolean;
}

const DropdownWrapperUI = <Item extends BaseItemData<Record<string, unknown>>>(props: DropdownWrapperUIProps<Item>) => {
  const { contextValue, dropdownRef, isStatic } = props;

  // Id linking the helper text to the combobox/trigger via aria-describedby (WCAG SC 1.3.1).
  const helperTextId = contextValue.helperText && contextValue.id ? `${contextValue.id}-helper-text` : undefined;
  const searchInMenu = isSearchInMenu(contextValue);
  const [isKeyboardNavigation, setIsKeyboardNavigation] = useState(false);

  return (
    <DropdownContext.Provider value={{ ...contextValue, helperTextId, searchInMenu, isKeyboardNavigation }}>
      <DropdownBase
        dropdownRef={dropdownRef}
        onKeyDownCapture={() => setIsKeyboardNavigation(true)}
        onMouseMoveCapture={() => setIsKeyboardNavigation(false)}
      >
        {contextValue.boxMode ? <DropdownBoxMode /> : isStatic ? <DropdownStaticTrigger /> : <DropdownPopup />}
      </DropdownBase>
    </DropdownContext.Provider>
  );
};

export default DropdownWrapperUI;
