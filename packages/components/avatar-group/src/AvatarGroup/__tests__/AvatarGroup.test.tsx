import { describe, it, expect, vi } from "vitest";
import React from "react";
import { render, fireEvent } from "@testing-library/react";
import AvatarGroup from "../AvatarGroup";
import { Avatar } from "@vibe/avatar";

describe("AvatarGroup clickable wrapping", () => {
  it("wraps every avatar in a role=button by default", () => {
    const { container } = render(
      <AvatarGroup max={2}>
        <Avatar text="P1" aria-label="Person 1" />
        <Avatar text="P2" aria-label="Person 2" />
      </AvatarGroup>
    );
    expect(container.querySelectorAll('[role="button"]')).toHaveLength(2);
  });

  it("does not wrap avatars without onClick when shouldOnlyWrapClickableAvatars is set", () => {
    const { container } = render(
      <AvatarGroup max={2} shouldOnlyWrapClickableAvatars>
        <Avatar text="P1" aria-label="Person 1" />
        <Avatar text="P2" />
      </AvatarGroup>
    );
    expect(container.querySelectorAll('[role="button"]')).toHaveLength(0);
    expect(container.querySelectorAll('[tabindex="0"]')).toHaveLength(1);
  });

  it("keeps avatars with onClick clickable when shouldOnlyWrapClickableAvatars is set", () => {
    const onClick = vi.fn();
    const { container } = render(
      <AvatarGroup max={2} shouldOnlyWrapClickableAvatars>
        <Avatar id="clickable" text="P1" aria-label="Person 1" onClick={onClick} />
        <Avatar text="P2" aria-label="Person 2" />
      </AvatarGroup>
    );
    const buttons = container.querySelectorAll('[role="button"]');
    expect(buttons).toHaveLength(1);
    fireEvent.click(buttons[0]);
    expect(onClick).toHaveBeenCalledWith(expect.anything(), "clickable");
  });
});
