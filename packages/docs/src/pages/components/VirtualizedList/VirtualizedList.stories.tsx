import React, { useCallback } from "react";
import { VirtualizedList, Flex, type VirtualizedListItem, Heading } from "@vibe/core";
import { generateItems } from "./VirtualizedList.stories.helpers";

export default {
  title: "Components/VirtualizedList",
  component: VirtualizedList
};

const virtualizedListTemplate = (args: VirtualizedListItem) => {
  const itemRenderer = useCallback((item: VirtualizedListItem, index: number, style: React.CSSProperties) => {
    const backgroundColor = index % 2 === 0 ? "#e1e1e1" : "#f8f8f0";
    return (
      <div key={index} style={style}>
        <Flex
          align="center"
          justify="center"
          style={{
            backgroundColor,
            height: item.height
          }}
        >
          {item.value as React.ReactNode}
        </Flex>
      </div>
    );
  }, []);
  return (
    <Flex align="start" gap="large" style={{ width: "100%" }} direction="row">
      <Flex
        align="center"
        style={{
          width: 330,
          height: 300,
          overflow: "hidden"
        }}
      >
        <div style={{ width: 200, height: "100%" }}>
          <Heading type="h3">Vertical List</Heading>
          <VirtualizedList
            {...args}
            items={generateItems(30, 1000, "vertical")}
            itemRenderer={itemRenderer}
            getItemSize={item => item.height}
          />
        </div>
      </Flex>
      <Flex
        align="center"
        style={{
          flexGrow: 1,
          height: 300,
          overflow: "hidden"
        }}
      >
        <div style={{ height: "100%", width: "100%" }}>
          <Heading type="h3">Horizontal List</Heading>
          <VirtualizedList
            {...args}
            items={generateItems(100, 1000, "horizontal")}
            itemRenderer={itemRenderer}
            getItemSize={item => item.width}
            layout="horizontal"
          />
        </div>
      </Flex>
    </Flex>
  );
};

export const Overview = {
  render: virtualizedListTemplate.bind({}),
  name: "Overview"
};

export const SemanticList = {
  render: () => {
    const itemRenderer = (item: VirtualizedListItem, index: number, style: React.CSSProperties) => (
      <div key={index} style={style} role="listitem">
        <Flex align="center" style={{ height: item.height }}>
          {item.value as React.ReactNode}
        </Flex>
      </div>
    );

    return (
      <div style={{ width: 200, height: 300 }}>
        <VirtualizedList
          items={generateItems(30, 1000, "vertical")}
          itemRenderer={itemRenderer}
          getItemSize={item => item.height}
          role="list"
          aria-label="Items"
          roleTarget="itemsContainer"
        />
      </div>
    );
  },
  name: "Semantic list"
};
