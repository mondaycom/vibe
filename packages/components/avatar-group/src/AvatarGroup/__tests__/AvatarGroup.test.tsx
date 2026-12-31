import { describe, it, expect, vi } from "vitest";
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import AvatarGroup from "../AvatarGroup";
import { Avatar } from "@vibe/avatar";

describe("AvatarGroup avatars without onClick", () => {
  it("does not wrap them in a clickable element", () => {
    const { container } = render(
      <AvatarGroup max={2}>
        <Avatar text="P1" aria-label="Person 1" />
        <Avatar text="P2" aria-label="Person 2" />
      </AvatarGroup>
    );
    expect(container.querySelectorAll('[data-testid="clickable"]')).toHaveLength(0);
  });

  it("does not expose an avatar without a label as a button or a tab stop", () => {
    const { container } = render(
      <AvatarGroup max={2}>
        <Avatar text="P1" />
        <Avatar text="P2" />
      </AvatarGroup>
    );
    expect(screen.queryAllByRole("button")).toHaveLength(0);
    expect(container.querySelectorAll('[tabindex="0"]')).toHaveLength(0);
  });

  it("keeps a labelled avatar focusable for its tooltip", () => {
    render(
      <AvatarGroup max={2}>
        <Avatar text="P1" aria-label="Person 1" />
        <Avatar text="P2" />
      </AvatarGroup>
    );
    expect(screen.getByLabelText("Person 1")).toHaveAttribute("tabindex", "0");
  });

  it("keeps the name of a labelled avatar that has no tooltip", () => {
    render(
      <AvatarGroup max={2}>
        <Avatar text="P1" aria-label="Person 1" withoutTooltip />
        <Avatar text="P2" />
      </AvatarGroup>
    );
    expect(screen.getByRole("img", { name: "Person 1" })).toBeInTheDocument();
    expect(screen.queryAllByRole("button")).toHaveLength(0);
  });
});

describe("AvatarGroup avatars with onClick", () => {
  it("stay clickable and call their handler with the avatar id", () => {
    const onClick = vi.fn();
    const { container } = render(
      <AvatarGroup max={2}>
        <Avatar id="clickable" text="P1" aria-label="Person 1" onClick={onClick} />
        <Avatar text="P2" aria-label="Person 2" />
      </AvatarGroup>
    );
    expect(container.querySelectorAll('[data-testid="clickable"]')).toHaveLength(1);
    fireEvent.click(screen.getByLabelText("Person 1"));
    expect(onClick).toHaveBeenCalledWith(expect.anything(), "clickable");
  });
});
