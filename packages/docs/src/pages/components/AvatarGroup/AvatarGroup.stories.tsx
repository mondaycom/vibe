import React from "react";
import { useCallback, useState } from "react";
import { StoryDescription } from "vibe-storybook-components";
import { type Meta, type StoryObj } from "@storybook/react";
import { createStoryMetaSettingsDecorator } from "../../../utils/createStoryMetaSettingsDecorator";
import person1 from "../Avatar/assets/person1.png";
import person2 from "../Avatar/assets/person2.png";
import person3 from "../Avatar/assets/person3.png";
import person4 from "../Avatar/assets/person4.png";
import {
  AvatarGroup,
  type AvatarGroupProps,
  Avatar,
  Flex,
  Slider,
  Table,
  TableHeader,
  TableHeaderCell,
  TableBody,
  TableRow,
  TableCell
} from "@vibe/core";

const metaSettings = createStoryMetaSettingsDecorator({
  component: AvatarGroup
});

export default {
  title: "Components/AvatarGroup",
  component: AvatarGroup,
  argTypes: {
    ...metaSettings.argTypes,
    counterProps: {
      control: "object",
      table: {
        type: {
          summary: "AvatarGroupCounterVisualProps",
          detail: `{
    color?: "light" | "dark";
    count?: number;
    prefix?: string;
    maxDigits?: number;
    ariaLabelItemsName?: string;
    noAnimation?: boolean;
    dialogContainerSelector?: string;
}`
        }
      }
    }
  },
  decorators: metaSettings.decorators,
  parameters: {
    docs: {
      liveEdit: {
        scope: { StoryDescription, person1, person2, person3, person4 }
      }
    }
  }
} satisfies Meta<typeof AvatarGroup>;

type Story = StoryObj<typeof AvatarGroup>;

interface AvatarGroupTemplateProps extends AvatarGroupProps {
  persons: Record<`person${1 | 2 | 3 | 4}`, string>;
}
const avatarGroupTemplate = ({ persons, ...args }: AvatarGroupTemplateProps) => {
  return (
    <AvatarGroup size="large" max={3} {...args}>
      <Avatar type="img" src={persons.person2} aria-label="Sophia Johnson" />
      <Avatar type="img" src={persons.person3} aria-label="Marco DiAngelo" />
      <Avatar type="img" src={persons.person4} aria-label="Liam Caldwell" />
      <Avatar type="img" src={persons.person1} aria-label="Julia Martinez" />
      <Avatar type="img" src={persons.person2} aria-label="Sophia Johnson" />
      <Avatar type="img" src={persons.person3} aria-label="Marco DiAngelo" />
      <Avatar type="img" src={persons.person4} aria-label="Liam Caldwell" />
      <Avatar type="img" src={persons.person1} aria-label="Julia Martinez" />
      <Avatar type="img" src={persons.person2} aria-label="Sophia Johnson" />
      <Avatar type="img" src={persons.person3} aria-label="Marco DiAngelo" />
      <Avatar type="img" src={persons.person4} aria-label="Liam Caldwell" />
      <Avatar type="img" src={persons.person1} aria-label="Julia Martinez" />
      <Avatar type="text" text="MR" aria-label="Mark Roytstein" />
    </AvatarGroup>
  );
};

export const Overview: StoryObj<typeof avatarGroupTemplate> = {
  render: avatarGroupTemplate.bind({}),
  args: {
    persons: {
      person1: person1,
      person2: person2,
      person3: person3,
      person4: person4
    }
  },
  argTypes: {
    persons: { table: { disable: true } }
  },
  parameters: {
    docs: {
      liveEdit: {
        isEnabled: false
      }
    }
  }
};

export const Size: Story = {
  render: () => (
    <Flex direction="column" gap="large" align="start">
      <StoryDescription description="Large" vertical align={StoryDescription.align.START}>
        <AvatarGroup size="large" type="img" max={4}>
          <Avatar type="img" src={person1} aria-label="Julia Martinez" />
          <Avatar type="img" src={person2} aria-label="Sophia Johnson" />
          <Avatar type="img" src={person3} aria-label="Marco DiAngelo" />
          <Avatar type="img" src={person4} aria-label="Liam Caldwell" />
          <Avatar type="img" src={person1} aria-label="Julia Martinez" />
          <Avatar type="img" src={person2} aria-label="Sophia Johnson" />
          <Avatar type="img" src={person3} aria-label="Marco DiAngelo" />
          <Avatar type="img" src={person4} aria-label="Liam Caldwell" />
          <Avatar type="img" src={person1} aria-label="Julia Martinez" />
          <Avatar type="img" src={person2} aria-label="Sophia Johnson" />
          <Avatar type="img" src={person3} aria-label="Marco DiAngelo" />
          <Avatar type="img" src={person4} aria-label="Liam Caldwell" />
          <Avatar type="img" src={person1} aria-label="Julia Martinez" />
          <Avatar type="img" src={person2} aria-label="Sophia Johnson" />
        </AvatarGroup>
      </StoryDescription>
      <StoryDescription description="Medium" vertical align={StoryDescription.align.START}>
        <AvatarGroup size="medium" type="img" max={4}>
          <Avatar type="img" src={person1} aria-label="Julia Martinez" />
          <Avatar type="img" src={person2} aria-label="Sophia Johnson" />
          <Avatar type="img" src={person3} aria-label="Marco DiAngelo" />
          <Avatar type="img" src={person4} aria-label="Liam Caldwell" />
          <Avatar type="img" src={person1} aria-label="Julia Martinez" />
          <Avatar type="img" src={person2} aria-label="Sophia Johnson" />
          <Avatar type="img" src={person3} aria-label="Marco DiAngelo" />
          <Avatar type="img" src={person4} aria-label="Liam Caldwell" />
          <Avatar type="img" src={person1} aria-label="Julia Martinez" />
          <Avatar type="img" src={person2} aria-label="Sophia Johnson" />
          <Avatar type="img" src={person3} aria-label="Marco DiAngelo" />
          <Avatar type="img" src={person4} aria-label="Liam Caldwell" />
          <Avatar type="img" src={person1} aria-label="Julia Martinez" />
          <Avatar type="img" src={person2} aria-label="Sophia Johnson" />
        </AvatarGroup>
      </StoryDescription>
      <StoryDescription description="Small" vertical align={StoryDescription.align.START}>
        <AvatarGroup size="small" type="img" max={4}>
          <Avatar type="img" src={person1} aria-label="Julia Martinez" />
          <Avatar type="img" src={person2} aria-label="Sophia Johnson" />
          <Avatar type="img" src={person3} aria-label="Marco DiAngelo" />
          <Avatar type="img" src={person4} aria-label="Liam Caldwell" />
          <Avatar type="img" src={person1} aria-label="Julia Martinez" />
          <Avatar type="img" src={person2} aria-label="Sophia Johnson" />
          <Avatar type="img" src={person3} aria-label="Marco DiAngelo" />
          <Avatar type="img" src={person4} aria-label="Liam Caldwell" />
          <Avatar type="img" src={person1} aria-label="Julia Martinez" />
          <Avatar type="img" src={person2} aria-label="Sophia Johnson" />
          <Avatar type="img" src={person3} aria-label="Marco DiAngelo" />
          <Avatar type="img" src={person4} aria-label="Liam Caldwell" />
          <Avatar type="img" src={person1} aria-label="Julia Martinez" />
          <Avatar type="img" src={person2} aria-label="Sophia Johnson" />
        </AvatarGroup>
      </StoryDescription>
      <StoryDescription description="XS" vertical align={StoryDescription.align.START}>
        <AvatarGroup size="xs" type="img" max={4}>
          <Avatar type="img" src={person1} aria-label="Julia Martinez" />
          <Avatar type="img" src={person2} aria-label="Sophia Johnson" />
          <Avatar type="img" src={person3} aria-label="Marco DiAngelo" />
          <Avatar type="img" src={person4} aria-label="Liam Caldwell" />
          <Avatar type="img" src={person1} aria-label="Julia Martinez" />
          <Avatar type="img" src={person2} aria-label="Sophia Johnson" />
          <Avatar type="img" src={person3} aria-label="Marco DiAngelo" />
          <Avatar type="img" src={person4} aria-label="Liam Caldwell" />
          <Avatar type="img" src={person1} aria-label="Julia Martinez" />
          <Avatar type="img" src={person2} aria-label="Sophia Johnson" />
          <Avatar type="img" src={person3} aria-label="Marco DiAngelo" />
          <Avatar type="img" src={person4} aria-label="Liam Caldwell" />
          <Avatar type="img" src={person1} aria-label="Julia Martinez" />
          <Avatar type="img" src={person2} aria-label="Sophia Johnson" />
        </AvatarGroup>
      </StoryDescription>
    </Flex>
  )
};

export const ColorVariants: Story = {
  render: () => (
    <Flex direction="column" gap="large" align="start">
      <StoryDescription description="Light" vertical align={StoryDescription.align.START}>
        <AvatarGroup
          size="large"
          type="img"
          max={4}
          counterProps={{
            color: "light"
          }}
        >
          <Avatar type="img" src={person1} aria-label="Julia Martinez" />
          <Avatar type="img" src={person2} aria-label="Sophia Johnson" />
          <Avatar type="img" src={person3} aria-label="Marco DiAngelo" />
          <Avatar type="img" src={person4} aria-label="Liam Caldwell" />
          <Avatar type="img" src={person1} aria-label="Julia Martinez" />
          <Avatar type="img" src={person2} aria-label="Sophia Johnson" />
          <Avatar type="img" src={person3} aria-label="Marco DiAngelo" />
          <Avatar type="img" src={person4} aria-label="Liam Caldwell" />
          <Avatar type="img" src={person1} aria-label="Julia Martinez" />
          <Avatar type="img" src={person2} aria-label="Sophia Johnson" />
          <Avatar type="img" src={person3} aria-label="Marco DiAngelo" />
          <Avatar type="img" src={person4} aria-label="Liam Caldwell" />
          <Avatar type="img" src={person1} aria-label="Julia Martinez" />
          <Avatar type="img" src={person2} aria-label="Sophia Johnson" />
        </AvatarGroup>
      </StoryDescription>
      <StoryDescription description="Dark" vertical align={StoryDescription.align.START}>
        <AvatarGroup
          size="large"
          type="img"
          max={4}
          counterProps={{
            color: "dark"
          }}
        >
          <Avatar type="img" src={person1} aria-label="Julia Martinez" />
          <Avatar type="img" src={person2} aria-label="Sophia Johnson" />
          <Avatar type="img" src={person3} aria-label="Marco DiAngelo" />
          <Avatar type="img" src={person4} aria-label="Liam Caldwell" />
          <Avatar type="img" src={person1} aria-label="Julia Martinez" />
          <Avatar type="img" src={person2} aria-label="Sophia Johnson" />
          <Avatar type="img" src={person3} aria-label="Marco DiAngelo" />
          <Avatar type="img" src={person4} aria-label="Liam Caldwell" />
          <Avatar type="img" src={person1} aria-label="Julia Martinez" />
          <Avatar type="img" src={person2} aria-label="Sophia Johnson" />
          <Avatar type="img" src={person3} aria-label="Marco DiAngelo" />
          <Avatar type="img" src={person4} aria-label="Liam Caldwell" />
          <Avatar type="img" src={person1} aria-label="Julia Martinez" />
          <Avatar type="img" src={person2} aria-label="Sophia Johnson" />
        </AvatarGroup>
      </StoryDescription>
    </Flex>
  )
};

export const MaxAvatarsToDisplay: Story = {
  render: () => {
    const [max, setMax] = useState(4);

    return (
      <Flex direction="column" gap="medium" align="start" style={{ width: "100%" }}>
        <Slider
          size="small"
          min={1}
          max={14}
          defaultValue={max}
          onChange={value => setMax(value as number)}
          valueText={`${max}`}
        />
        <AvatarGroup size="large" max={max}>
          <Avatar type="img" src={person1} aria-label="Julia Martinez" />
          <Avatar type="img" src={person2} aria-label="Sophia Johnson" />
          <Avatar type="img" src={person3} aria-label="Marco DiAngelo" />
          <Avatar type="img" src={person4} aria-label="Liam Caldwell" />
          <Avatar type="img" src={person1} aria-label="Julia Martinez" />
          <Avatar type="img" src={person2} aria-label="Sophia Johnson" />
          <Avatar type="img" src={person3} aria-label="Marco DiAngelo" />
          <Avatar type="img" src={person4} aria-label="Liam Caldwell" />
          <Avatar type="img" src={person1} aria-label="Julia Martinez" />
          <Avatar type="img" src={person2} aria-label="Sophia Johnson" />
          <Avatar type="img" src={person3} aria-label="Marco DiAngelo" />
          <Avatar type="img" src={person4} aria-label="Liam Caldwell" />
          <Avatar type="img" src={person1} aria-label="Julia Martinez" />
          <Avatar type="img" src={person2} aria-label="Sophia Johnson" />
        </AvatarGroup>
      </Flex>
    );
  }
};

export const HoverVsClickable: Story = {
  render: () => {
    const getDummyAvatarsProps = useCallback((numItems: number) => {
      const avatarsProps = [
        {
          type: "img",
          src: person1,
          "aria-label": "Julia Martinez"
        },
        {
          type: "img",
          src: person2,
          "aria-label": "Sophia Johnson"
        },
        {
          type: "img",
          src: person3,
          "aria-label": "Marco DiAngelo"
        },
        {
          type: "img",
          src: person4,
          "aria-label": "Liam Caldwell"
        }
      ];

      const result = [];

      for (let i = 0; i < numItems; i++) {
        result.push(avatarsProps[i % avatarsProps.length]);
      }

      return result;
    }, []);

    return (
      <Flex direction="row" gap="large">
        <StoryDescription description="Counter hover" vertical align={StoryDescription.align.START}>
          <AvatarGroup
            size="large"
            max={4}
            counterTooltipCustomProps={{
              position: "bottom"
            }}
          >
            {getDummyAvatarsProps(14).map(avatarProps => (
              <Avatar {...avatarProps} />
            ))}
          </AvatarGroup>
        </StoryDescription>
        <StoryDescription description="Counter click" vertical align={StoryDescription.align.START}>
          <Flex>
            <AvatarGroup size="large" max={4}>
              {getDummyAvatarsProps(14).map((avatarProps, index) => (
                <Avatar {...avatarProps} onClick={() => {}} id={String(index)} />
              ))}
            </AvatarGroup>
          </Flex>
        </StoryDescription>
      </Flex>
    );
  }
};

export const OnlyClickableAvatarsInteractive: Story = {
  render: () => (
    <AvatarGroup size="large" max={4} shouldOnlyWrapClickableAvatars>
      <Avatar type="img" src={person1} aria-label="Julia Martinez" />
      <Avatar type="img" src={person2} aria-label="Sophia Johnson" onClick={() => {}} id="sophia" />
      <Avatar type="img" src={person3} aria-label="Marco DiAngelo" />
      <Avatar type="img" src={person4} aria-label="Liam Caldwell" />
    </AvatarGroup>
  )
};

export const Disabled: Story = {
  render: () => {
    return (
      <AvatarGroup size="large" max={4} disabled>
        <Avatar type="img" src={person1} aria-label="Julia Martinez" />
        <Avatar type="img" src={person2} aria-label="Sophia Johnson" />
        <Avatar type="img" src={person3} aria-label="Marco DiAngelo" />
        <Avatar type="img" src={person4} aria-label="Liam Caldwell" />
        <Avatar type="img" src={person1} aria-label="Julia Martinez" />
        <Avatar type="img" src={person2} aria-label="Sophia Johnson" />
        <Avatar type="img" src={person3} aria-label="Marco DiAngelo" />
        <Avatar type="img" src={person4} aria-label="Liam Caldwell" />
        <Avatar type="img" src={person1} aria-label="Julia Martinez" />
        <Avatar type="img" src={person2} aria-label="Sophia Johnson" />
        <Avatar type="img" src={person3} aria-label="Marco DiAngelo" />
        <Avatar type="img" src={person4} aria-label="Liam Caldwell" />
        <Avatar type="img" src={person1} aria-label="Julia Martinez" />
        <Avatar type="img" src={person2} aria-label="Sophia Johnson" />
      </AvatarGroup>
    );
  }
};

export const LastSeenUsers: Story = {
  render: () => (
    <Flex direction="row" gap="medium">
      <div>Last seen</div>
      <AvatarGroup size="medium" max={4} counterProps={{ color: "dark" }} type="img">
        <Avatar src={person1} aria-label="Julia Martinez" />
        <Avatar src={person2} aria-label="Sophia Johnson" />
        <Avatar src={person3} aria-label="Marco DiAngelo" />
        <Avatar src={person4} aria-label="Liam Caldwell" />
        <Avatar src={person1} aria-label="Julia Martinez" />
        <Avatar src={person2} aria-label="Sophia Johnson" />
        <Avatar src={person3} aria-label="Marco DiAngelo" />
        <Avatar src={person4} aria-label="Liam Caldwell" />
        <Avatar src={person1} aria-label="Julia Martinez" />
        <Avatar src={person2} aria-label="Sophia Johnson" />
        <Avatar src={person3} aria-label="Marco DiAngelo" />
        <Avatar src={person4} aria-label="Liam Caldwell" />
        <Avatar src={person1} aria-label="Julia Martinez" />
        <Avatar src={person2} aria-label="Sophia Johnson" />
      </AvatarGroup>
    </Flex>
  )
};

export const CustomCounter: Story = {
  render: () => (
    <AvatarGroup
      size="large"
      type="img"
      max={4}
      counterProps={{
        count: 100500,
        color: "dark",
        prefix: "",
        maxDigits: 5
      }}
    >
      <Avatar src={person1} aria-label="Julia Martinez" />
      <Avatar src={person2} aria-label="Sophia Johnson" />
      <Avatar src={person3} aria-label="Marco DiAngelo" />
      <Avatar src={person4} aria-label="Liam Caldwell" />
    </AvatarGroup>
  )
};

export const GridTooltip: Story = {
  render: () => (
    <AvatarGroup size="large" type="img" max={4}>
      <Avatar src={person1} />
      <Avatar src={person2} />
      <Avatar src={person3} />
      <Avatar src={person4} />
      <Avatar src={person1} />
      <Avatar src={person2} />
      <Avatar src={person3} />
      <Avatar src={person4} />
      <Avatar src={person1} />
      <Avatar src={person2} />
      <Avatar src={person3} />
      <Avatar src={person4} />
      <Avatar src={person1} />
      <Avatar src={person2} />
      <Avatar src={person3} />
      <Avatar src={person4} />
    </AvatarGroup>
  )
};

export const CounterCustomTooltipContent: Story = {
  render: () => (
    <AvatarGroup
      size="large"
      type="img"
      max={4}
      counterTooltipCustomProps={{
        content: "... and plenty more employees"
      }}
    >
      <Avatar src={person1} aria-label="Julia Martinez" />
      <Avatar src={person2} aria-label="Sophia Johnson" />
      <Avatar src={person3} aria-label="Marco DiAngelo" />
      <Avatar src={person4} aria-label="Liam Caldwell" />
      <Avatar src={person1} aria-label="Julia Martinez" />
      <Avatar src={person2} aria-label="Sophia Johnson" />
      <Avatar src={person3} aria-label="Marco DiAngelo" />
      <Avatar src={person4} aria-label="Liam Caldwell" />
    </AvatarGroup>
  )
};

export const VirtualizedList: Story = {
  render: () => {
    const avatars = [
      <Avatar src={person1} aria-label="Julia Martinez" />,
      <Avatar src={person2} aria-label="Sophia Johnson" />,
      <Avatar src={person3} aria-label="Marco DiAngelo" />,
      <Avatar src={person4} aria-label="Liam Caldwell" />
    ];

    const getDummyAvatars = (multiplier: number) => {
      let result: typeof avatars = [];

      for (let i = 0; i < multiplier; ++i) {
        result = result.concat(avatars);
      }

      return result;
    };

    return (
      <AvatarGroup size="large" max={4} counterTooltipIsVirtualizedList type="img">
        {getDummyAvatars(334)}
      </AvatarGroup>
    );
  }
};

export const DisplayingTeams: Story = {
  render: () => (
    <Table
      columns={[
        {
          id: "name",
          title: "Name"
        },
        {
          id: "email",
          title: "Email"
        },
        {
          id: "title",
          title: "Title"
        },
        {
          id: "teams",
          title: "Teams"
        }
      ]}
      errorState={<div />}
      emptyState={<div />}
    >
      <TableHeader>
        <TableHeaderCell title="Name" />
        <TableHeaderCell title="Email" />
        <TableHeaderCell title="Title" />
        <TableHeaderCell title="Teams" />
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>
            <Flex direction="row" gap="small">
              <Avatar type="img" src={person1} size="medium" aria-label="Julia Martinez" />
              Julia Martinez
            </Flex>
          </TableCell>
          <TableCell>julia@martinez.com</TableCell>
          <TableCell>Developer</TableCell>
          <TableCell>
            <AvatarGroup
              size="medium"
              max={2}
              counterProps={{
                ariaLabelItemsName: "teams"
              }}
            >
              <Avatar type="text" text="T1" backgroundColor="peach" aria-label="Team 1" />
              <Avatar type="text" text="T2" backgroundColor="bubble" aria-label="Team 2" />
              <Avatar type="text" text="T3" backgroundColor="berry" aria-label="Team 3" />
            </AvatarGroup>
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  )
};
