import React from "react";
import {
  SplitButton,
  SplitButtonMenu,
  MenuItem,
  Menu,
  MenuTitle,
  Button,
  Dialog,
  DialogContentContainer,
  type SplitButtonProps
} from "@vibe/core";
import { Add, Announcement, Check, Download, Favorite, Moon, Sun, Upload } from "@vibe/icons";
import { createStoryMetaSettingsDecorator } from "../../../utils/createStoryMetaSettingsDecorator";

const metaSettings = createStoryMetaSettingsDecorator({
  component: SplitButton,
  iconPropNamesArray: ["leftIcon", "rightIcon"],
  actionPropsArray: ["secondaryDialogContent", "onSecondaryDialogDidShow", "onSecondaryDialogDidHide", "onClick"]
});

export default {
  title: "Components/SplitButton",
  component: SplitButton,

  subcomponents: {
    SplitButtonMenu
  },

  argTypes: metaSettings.argTypes,
  decorators: metaSettings.decorators,
  parameters: {
    docs: {
      liveEdit: {
        scope: { Add, Announcement, Check, Download, Favorite, Moon, Sun, Upload }
      }
    }
  }
};

export const Overview = {
  render: (args: SplitButtonProps) => (
    <SplitButton id="overview-split-button" aria-label="Overview split button" {...args}>
      Button
    </SplitButton>
  ),
  args: {
    secondaryDialogContent: () => (
      <SplitButtonMenu id="overview-split-menu">
        <MenuItem id="overview-menu-check" icon={Check} title="Hey" />
        <MenuItem id="overview-menu-announcement" icon={Announcement} title="There" />
      </SplitButtonMenu>
    )
  },
  parameters: {
    docs: {
      liveEdit: { isEnabled: false }
    }
  }
};

export const Types = {
  render: () => (
    <>
      <SplitButton
        id="types-primary"
        aria-label="Primary split button"
        secondaryDialogContent={
          <SplitButtonMenu id="types-primary-menu">
            <MenuItem id="types-primary-check" icon={Check} title="Hey" />
            <MenuItem id="types-primary-announcement" icon={Announcement} title="There" />
          </SplitButtonMenu>
        }
      >
        Primary
      </SplitButton>
      <SplitButton
        id="types-secondary"
        aria-label="Secondary split button"
        kind="secondary"
        secondaryDialogContent={
          <SplitButtonMenu id="types-secondary-menu">
            <MenuItem id="types-secondary-check" icon={Check} title="Hey" />
            <MenuItem id="types-secondary-announcement" icon={Announcement} title="There" />
          </SplitButtonMenu>
        }
      >
        Secondary
      </SplitButton>
      <SplitButton
        id="types-tertiary"
        aria-label="Tertiary split button"
        kind="tertiary"
        secondaryDialogContent={
          <SplitButtonMenu id="types-tertiary-menu">
            <MenuItem id="types-tertiary-check" icon={Check} title="Hey" />
            <MenuItem id="types-tertiary-announcement" icon={Announcement} title="There" />
          </SplitButtonMenu>
        }
      >
        Tertiary
      </SplitButton>
    </>
  )
};

export const Sizes = {
  render: () => (
    <>
      <SplitButton
        id="sizes-small"
        aria-label="Small split button"
        size="small"
        secondaryDialogContent={
          <SplitButtonMenu id="sizes-small-menu">
            <MenuItem id="sizes-small-check" icon={Check} title="Hey" />
            <MenuItem id="sizes-small-announcement" icon={Announcement} title="There" />
          </SplitButtonMenu>
        }
      >
        Small
      </SplitButton>
      <SplitButton
        id="sizes-medium"
        aria-label="Medium split button"
        size="medium"
        secondaryDialogContent={
          <SplitButtonMenu id="sizes-medium-menu">
            <MenuItem id="sizes-medium-check" icon={Check} title="Hey" />
            <MenuItem id="sizes-medium-announcement" icon={Announcement} title="There" />
          </SplitButtonMenu>
        }
      >
        Medium
      </SplitButton>
      <SplitButton
        id="sizes-large"
        aria-label="Large split button"
        size="large"
        secondaryDialogContent={
          <SplitButtonMenu id="sizes-large-menu">
            <MenuItem id="sizes-large-check" icon={Check} title="Hey" />
            <MenuItem id="sizes-large-announcement" icon={Announcement} title="There" />
          </SplitButtonMenu>
        }
      >
        Large
      </SplitButton>
    </>
  )
};

export const SplitButtonWithIcons = {
  render: () => (
    <>
      <SplitButton
        id="icons-left"
        aria-label="Split button with left icon"
        leftIcon={Add}
        secondaryDialogContent={
          <SplitButtonMenu id="icons-left-menu">
            <MenuItem id="icons-left-check" icon={Check} title="Hey" />
            <MenuItem id="icons-left-announcement" icon={Announcement} title="There" />
          </SplitButtonMenu>
        }
      >
        Left icon
      </SplitButton>
      <SplitButton
        id="icons-right"
        aria-label="Split button with right icon"
        rightIcon={Add}
        secondaryDialogContent={
          <SplitButtonMenu id="icons-right-menu">
            <MenuItem id="icons-right-check" icon={Check} title="Hey" />
            <MenuItem id="icons-right-announcement" icon={Announcement} title="There" />
          </SplitButtonMenu>
        }
      >
        Right icon
      </SplitButton>
    </>
  ),
  name: "Split button with icons"
};

export const SplitButtonAsThePrimaryAction = {
  render: () => (
    <SplitButton
      id="primary-action"
      aria-label="Use template split button"
      secondaryDialogPosition="bottom-start"
      secondaryDialogContent={
        <SplitButtonMenu id="primary-action-menu">
          <MenuItem id="primary-action-import" icon={Download} title="Import template" />
          <MenuItem id="primary-action-export" icon={Upload} title="Export template" />
        </SplitButtonMenu>
      }
    >
      Use template
    </SplitButton>
  ),
  name: "Split button as the primary action"
};

export const SecondarySplitButton = {
  render: () => (
    <>
      <SplitButton
        id="secondary-export"
        aria-label="Export options split button"
        kind="secondary"
        secondaryDialogPosition="bottom-start"
        secondaryDialogContent={
          <SplitButtonMenu id="secondary-export-menu">
            <MenuItem id="secondary-export-pdf" title="Export to PDF" />
            <MenuItem id="secondary-export-docx" title="Export to DOCX" />
            <MenuItem id="secondary-export-excel" title="Export to Excel" />
          </SplitButtonMenu>
        }
      >
        Export to CSV
      </SplitButton>
      <Button id="new-item-button" aria-label="Create new item">
        New item
      </Button>
    </>
  ),
  name: "Secondary split button"
};

export const EscapeScopedToLayer = {
  render: () => (
    <Dialog
      open
      position="bottom"
      content={
        <DialogContentContainer>
          <SplitButton
            id="scoped-escape-split-button"
            aria-label="Add file split button"
            isEscapeScopedToLayer
            secondaryDialogContent={
              <SplitButtonMenu id="scoped-escape-menu" aria-label="Add file - more actions">
                <MenuItem id="scoped-escape-upload" icon={Upload} title="Upload from computer" />
                <MenuItem id="scoped-escape-link" icon={Add} title="Add from link" />
              </SplitButtonMenu>
            }
          >
            Add file
          </SplitButton>
        </DialogContentContainer>
      }
    >
      <Button id="scoped-escape-reference">Surrounding dialog</Button>
    </Dialog>
  ),
  name: "Escape scoped to layer"
};

export const CustomMenu = {
  render: () => (
    <SplitButton
      id="custom-menu"
      aria-label="Custom menu split button"
      secondaryDialogContent={
        <Menu focusItemIndexOnMount={2} id="custom-menu-content" size="medium">
          <MenuTitle caption="Look up, you might see" captionPosition="top" />
          <MenuItem id="custom-menu-sun" icon={Sun} type="svg" title="The sun" />
          <MenuItem id="custom-menu-moon" icon={Moon} type="svg" title="The moon" />
          <MenuItem id="custom-menu-stars" icon={Favorite} type="svg" title="And the stars" />
        </Menu>
      }
    >
      Custom menu
    </SplitButton>
  ),
  name: "Custom menu"
};
