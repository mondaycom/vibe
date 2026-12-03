import React, { useLayoutEffect, useState } from "react";
import { Dialog } from "@vibe/dialog";
import { matchWidthMiddleware } from "../../utils/dropdown-modifiers";
import { useDropdownContext } from "../../context/DropdownContext";
import Menu from "../Menu/Menu";
import SingleSelectTrigger from "../Trigger/SingleSelectTrigger";
import MultiSelectTrigger from "../Trigger/MultiSelectTrigger";

const DropdownPopup = () => {
  const { multi, isOpen, isScreenReaderNavigable, getLabelProps } = useDropdownContext();
  const [isInlineContainerMounted, setIsInlineContainerMounted] = useState(false);
  const inlineContainerId = isScreenReaderNavigable ? `${getLabelProps().id}-menu-container` : undefined;

  // Dialog resolves containerSelector at render time, so re-render once the container exists.
  useLayoutEffect(() => {
    setIsInlineContainerMounted(Boolean(isScreenReaderNavigable));
  }, [isScreenReaderNavigable]);

  const popup = (
    <Dialog
      open
      useDerivedStateFromProps
      // Keep the menu mounted for downshift, but only run Floating UI while it's open.
      positioningActive={isOpen}
      position="bottom-start"
      moveBy={{ main: 4, secondary: 0 }}
      observeContentResize={true}
      showTrigger={[]}
      hideTrigger={[]}
      middleware={[matchWidthMiddleware]}
      content={<Menu />}
      referenceWrapperElement="div"
      containerSelector={inlineContainerId && isInlineContainerMounted ? `[id="${inlineContainerId}"]` : undefined}
    >
      {multi ? <MultiSelectTrigger /> : <SingleSelectTrigger />}
    </Dialog>
  );

  if (!inlineContainerId) return popup;

  // Rendering the menu right after the trigger puts its options next in reading order, so screen-reader
  // swipe/arrow navigation moves from the input into the options instead of to the end of the document.
  return (
    <>
      {popup}
      <div id={inlineContainerId} />
    </>
  );
};

export default DropdownPopup;
