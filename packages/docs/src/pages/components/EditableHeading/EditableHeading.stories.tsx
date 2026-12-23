import React from "react";
import { EditableHeading, Flex, Text } from "@vibe/core";
import { createStoryMetaSettingsDecorator } from "../../../utils/createStoryMetaSettingsDecorator";
import { createComponentTemplate } from "vibe-storybook-components";
import { overviewPlaySuite } from "./EditableHeading.interactions";

const metaSettings = createStoryMetaSettingsDecorator({
  component: EditableHeading,
  actionPropsArray: ["onChange"]
});

export default {
  title: "Components/EditableHeading",
  component: EditableHeading,
  argTypes: metaSettings.argTypes,
  decorators: metaSettings.decorators
};

const editableHeadingTemplate = createComponentTemplate(EditableHeading);

export const Overview = {
  render: editableHeadingTemplate.bind({}),
  args: {
    value: "This heading is an editable heading"
  },
  play: overviewPlaySuite,
  parameters: {
    docs: {
      liveEdit: {
        isEnabled: false
      }
    }
  }
};

export const Types = {
  render: () => (
    <Flex direction="column" gap="large" align="start">
      <Flex gap="large">
        <EditableHeading id="h1-light" aria-label="H1 light heading" type="h1" weight="light" value="H1 Light" />
        <EditableHeading id="h1-normal" aria-label="H1 normal heading" type="h1" weight="normal" value="H1 Normal" />
        <EditableHeading id="h1-medium" aria-label="H1 medium heading" type="h1" weight="medium" value="H1 Medium" />
        <EditableHeading id="h1-bold" aria-label="H1 bold heading" type="h1" weight="bold" value="H1 Bold" />
      </Flex>
      <Flex gap="large">
        <EditableHeading id="h2-light" aria-label="H2 light heading" type="h2" weight="light" value="H2 Light" />
        <EditableHeading id="h2-normal" aria-label="H2 normal heading" type="h2" weight="normal" value="H2 Normal" />
        <EditableHeading id="h2-medium" aria-label="H2 medium heading" type="h2" weight="medium" value="H2 Medium" />
        <EditableHeading id="h2-bold" aria-label="H2 bold heading" type="h2" weight="bold" value="H2 Bold" />
      </Flex>
      <Flex gap="large">
        <EditableHeading id="h3-light" aria-label="H3 light heading" type="h3" weight="light" value="H3 Light" />
        <EditableHeading id="h3-normal" aria-label="H3 normal heading" type="h3" weight="normal" value="H3 Normal" />
        <EditableHeading id="h3-medium" aria-label="H3 medium heading" type="h3" weight="medium" value="H3 Medium" />
        <EditableHeading id="h3-bold" aria-label="H3 bold heading" type="h3" weight="bold" value="H3 Bold" />
      </Flex>
    </Flex>
  )
};

export const WithExternalLabel = {
  render: () => (
    <Flex direction="column" gap="small" align="start">
      <Text id="profile-name-label" type="text2" weight="medium">
        Profile name
      </Text>
      <EditableHeading id="profile-name" aria-labelledby="profile-name-label" type="h2" value="Erika Congreves" />
    </Flex>
  )
};

export const WithPlaceholder = {
  render: () => (
    <EditableHeading
      id="with-placeholder"
      aria-label="Editable heading with placeholder"
      value="Clear heading to see placeholder"
      placeholder="Enter your heading here..."
    />
  )
};
