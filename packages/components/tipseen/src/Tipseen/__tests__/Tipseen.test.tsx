import { vi, describe, it, expect, beforeEach, afterEach } from "vitest";
import React from "react";
import { fireEvent, render, waitFor } from "@testing-library/react";
import { act } from "@testing-library/react-hooks";
import TipseenContent from "../TipseenContent";
import Tipseen from "../Tipseen";
import { DISMISS_BUTTON_TEXT, SUBMIT_BUTTON_TEXT } from "../TipseenConstants";
import renderer from "react-test-renderer";
import TipseenTitle from "../TipseenTitle";

const tipseenMockChildren = <div className="monday-storybook-tipseen_container" />;

describe("Snapshot tests", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe("TipseenTitle", () => {
    it("should render null without text", () => {
      const tree = renderer.create(<TipseenTitle />).toJSON();
      expect(tree).toMatchSnapshot();
    });

    it("should render correctly with given text", () => {
      const tree = renderer.create(<TipseenTitle text="I'm a title" />).toJSON();
      expect(tree).toMatchSnapshot();
    });
  });

  describe("Tipseen content tests", () => {
    it("renders correctly without props", () => {
      const { asFragment } = render(<TipseenContent />);
      expect(asFragment()).toMatchSnapshot();
    });
    it("renders correctly with dismiss", () => {
      const tree = renderer.create(<TipseenContent hideDismiss={false} />).toJSON();
      expect(tree).toMatchSnapshot();
    });
    it("renders correctly without submit", () => {
      const tree = renderer.create(<TipseenContent hideSubmit />).toJSON();
      expect(tree).toMatchSnapshot();
    });
  });

  describe("Tipseen tests", () => {
    it("renders correctly without p" + "rops", () => {
      const tree = renderer.create(<Tipseen content="content">{tipseenMockChildren}</Tipseen>).toJSON();
      expect(tree).toMatchSnapshot();
    });
    it("renders correctly without close", () => {
      const { asFragment } = render(
        <Tipseen content="content" showDelay={0} hideCloseButton>
          {tipseenMockChildren}
        </Tipseen>
      );
      expect(asFragment()).toMatchSnapshot();
    });
    it("renders correctly with dark close button theme", async () => {
      const { asFragment } = render(
        <Tipseen content="content" showDelay={0} closeButtonTheme="dark">
          {tipseenMockChildren}
        </Tipseen>
      );
      await waitFor(() => {
        expect(asFragment()).toBeTruthy();
      });
      expect(asFragment()).toMatchSnapshot();
    });
    it("renders correctly with floating variation", () => {
      const { container } = render(<Tipseen content="content" floating />);

      // Run timers to ensure any async operations complete
      act(() => {
        vi.runAllTimers();
      });

      expect(container.firstChild).toMatchSnapshot();
    });
  });
});

describe("Integration Tests", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe("Tipseen tests", () => {
    it("call onClose function when click on close button", () => {
      const onClickMock = vi.fn();
      const { getByLabelText } = render(
        <Tipseen content="content" onClose={onClickMock}>
          <div />
        </Tipseen>
      );

      waitFor(() => {
        fireEvent.click(getByLabelText("Close"));
        expect(onClickMock.mock.calls.length).toBe(1);
      });
    });
  });

  describe("Tipseen focus management", () => {
    const renderWithTrigger = (tipseenProps: Partial<React.ComponentProps<typeof Tipseen>> = {}) => {
      const Harness = ({ isTipseenShown }: { isTipseenShown: boolean }) => (
        <>
          <button type="button">Trigger</button>
          <button type="button">Elsewhere</button>
          {isTipseenShown && (
            <Tipseen showDelay={0} content={<TipseenContent title="Title">content</TipseenContent>} {...tipseenProps}>
              <div />
            </Tipseen>
          )}
        </>
      );
      const utils = render(<Harness isTipseenShown={false} />);
      utils.getByText("Trigger").focus();
      utils.rerender(<Harness isTipseenShown />);
      return {
        ...utils,
        dismiss: () => utils.rerender(<Harness isTipseenShown={false} />)
      };
    };

    it("does not move focus or add a tab stop by default", () => {
      const { getByText, getByLabelText } = renderWithTrigger();
      expect(getByText("Trigger")).toHaveFocus();
      expect(getByLabelText("Close").closest("[tabindex='-1']")).toBeNull();
    });

    it("does not return focus on dismiss by default", () => {
      const { getByLabelText, getByText, dismiss } = renderWithTrigger();
      getByLabelText("Close").focus();
      dismiss();
      expect(getByText("Trigger")).not.toHaveFocus();
    });

    it("moves focus into the tip on show when shouldManageFocus is set", () => {
      const { getByLabelText, getByText } = renderWithTrigger({ shouldManageFocus: true });
      const scope = document.activeElement as HTMLElement;
      expect(scope).toHaveAttribute("tabindex", "-1");
      expect(scope).toContainElement(getByLabelText("Close"));
      expect(scope).toContainElement(getByText(SUBMIT_BUTTON_TEXT).closest("button"));
      expect(getByLabelText("Close")).not.toHaveAttribute("tabindex");
    });

    it("returns focus to the previously focused element on dismiss when shouldManageFocus is set", () => {
      const { getByLabelText, getByText, dismiss } = renderWithTrigger({ shouldManageFocus: true });
      getByLabelText("Close").focus();
      dismiss();
      expect(getByText("Trigger")).toHaveFocus();
    });

    it("does not pull focus back on dismiss if the user moved focus out of the tip", () => {
      const { getByText, dismiss } = renderWithTrigger({ shouldManageFocus: true });
      getByText("Elsewhere").focus();
      dismiss();
      expect(getByText("Elsewhere")).toHaveFocus();
    });
  });

  describe("Tipseen content tests", () => {
    it("call onDismiss function when click on dismiss button", () => {
      const onDismissMock = vi.fn();
      const { getByText } = render(
        <TipseenContent hideDismiss={false} onDismiss={onDismissMock}>
          content
        </TipseenContent>
      );
      const dismissButton = getByText(DISMISS_BUTTON_TEXT);

      act(() => {
        fireEvent.click(dismissButton);
      });
      expect(onDismissMock.mock.calls.length).toBe(1);
    });

    it("call onSubmit function when click on dismiss button", () => {
      const onSubmitMock = vi.fn();
      const { getByText } = render(<TipseenContent onSubmit={onSubmitMock}>content</TipseenContent>);
      const submitButton = getByText(SUBMIT_BUTTON_TEXT);

      act(() => {
        fireEvent.click(submitButton);
      });
      expect(onSubmitMock.mock.calls.length).toBe(1);
    });
  });
});
