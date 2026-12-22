import React, { useState } from "react";
import { createComponentTemplate } from "vibe-storybook-components";
import { createStoryMetaSettingsDecorator } from "../../../utils/createStoryMetaSettingsDecorator";
import { Checkbox, Flex, Link } from "@vibe/core";
import { type Meta, type StoryObj } from "@storybook/react";

type Story = StoryObj<typeof Checkbox>;

const metaSettings = createStoryMetaSettingsDecorator({
  component: Checkbox,
  actionPropsArray: ["onChange"]
});

export default {
  title: "Components/Checkbox",
  component: Checkbox,
  argTypes: metaSettings.argTypes,
  decorators: metaSettings.decorators
} satisfies Meta<typeof Checkbox>;

const checkboxTemplate = createComponentTemplate(Checkbox);

export const Overview: Story = {
  render: checkboxTemplate.bind({}),
  args: {
    id: "overview-checkbox",
    label: "Option"
  },
  parameters: {
    docs: {
      liveEdit: {
        isEnabled: false
      }
    }
  }
};

export const States: Story = {
  render: () => (
    <Flex direction="column" align="start" gap="medium">
      <Checkbox label="Unselected" />
      <Checkbox label="Selected" defaultChecked />
      <Checkbox label="Indeterminate" indeterminate />
      <Checkbox label="Disabled" disabled />
      <Checkbox label="Disabled selected" disabled defaultChecked />
      <Checkbox label="Disabled indeterminate" disabled indeterminate />
    </Flex>
  )
};

export const Indeterminate: Story = {
  render: () => {
    const [selected, setSelected] = useState([true, false]);
    const all = selected.every(Boolean);
    const some = selected.some(Boolean);

    return (
      <Flex direction="column" align="start" gap="medium">
        <Checkbox
          label="All notifications"
          checked={all}
          indeterminate={some && !all}
          onChange={() => setSelected(selected.map(() => !all))}
        />
        {["Email", "Mobile"].map((label, index) => (
          <Checkbox
            key={label}
            label={label}
            checked={selected[index]}
            onChange={() => setSelected(selected.map((value, i) => (i === index ? !value : value)))}
          />
        ))}
      </Flex>
    );
  }
};

export const HiddenLabel: Story = {
  render: () => <Checkbox label={false} aria-label="Select row" />,
  name: "Hidden label"
};

export const Group: Story = {
  render: () => (
    <fieldset style={{ border: "none", margin: 0, padding: 0 }}>
      <legend style={{ marginBottom: "var(--space-8)" }}>Notify me by</legend>
      <Flex direction="column" align="start" gap="medium">
        <Checkbox name="notify" value="email" label="Email" defaultChecked />
        <Checkbox name="notify" value="mobile" label="Mobile" />
        <Checkbox name="notify" value="desktop" label="Desktop" />
      </Flex>
    </fieldset>
  )
};

export const SingleCheckbox: Story = {
  render: () => (
    <Checkbox
      id="single-checkbox"
      aria-label="Agree to terms and privacy policy"
      defaultChecked
      label={
        <>
          I agree to the <Link href={"#"} text="Terms of Service" inlineText></Link> and{" "}
          <Link href={"#"} text="Privacy Policy" inlineText></Link>.
        </>
      }
    />
  ),
  name: "Single checkbox"
};
