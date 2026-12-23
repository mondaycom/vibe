import { vi, beforeEach, afterEach, describe, it, expect } from "vitest";
import React from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import TextField from "../TextField";
import { TextFieldAriaLabel } from "../TextFieldConstants";
import userEvent from "@testing-library/user-event";

describe("TextField Tests", () => {
  let inputComponent;
  let onChangeStub;
  const defaultPlaceHolder = "Place Holder Text";
  let ref;
  beforeEach(() => {
    cleanup();
    ref = { current: null };
    onChangeStub = vi.fn();
    vi.useFakeTimers("modern");
    act(() => {
      inputComponent = render(
        <TextField placeholder={defaultPlaceHolder} onChange={onChangeStub} id="test" ref={ref} />
      );
    });
  });
  afterEach(() => {
    vi.useRealTimers();
    cleanup();
  });

  it("should display placeholder", () => {
    expect(screen.getByPlaceholderText(defaultPlaceHolder)).toBeTruthy();
  });

  it("on input mutate should call the callback stub with the value", () => {
    const input = screen.getByPlaceholderText(defaultPlaceHolder);
    const value = "Value of input";
    act(() => {
      fireEvent.change(input, { target: { value } });
    });
    expect(input.value).toBe(value);
  });

  it("on input mutate should call the stub with the value", () => {
    const input = screen.getByPlaceholderText(defaultPlaceHolder);
    const value = "Value of input";
    act(() => {
      fireEvent.change(input, { target: { value } });
    });
    expect(onChangeStub.mock.calls[0][0]).toEqual(value);
  });

  it("should not change the value instantly when debounce value is provided", () => {
    const { rerender } = inputComponent;
    act(() => {
      inputComponent = rerender(
        <TextField placeholder={defaultPlaceHolder} onChange={onChangeStub} id="test" debounceRate={200} />
      );
    });

    const value = "Value of input";
    const input = screen.getByPlaceholderText(defaultPlaceHolder);
    act(() => {
      fireEvent.change(input, { target: { value } });
    });

    expect(onChangeStub.mock.calls.length).toEqual(0);
  });

  it("should be able to forward ref", () => {
    const { rerender } = inputComponent;
    act(() => {
      inputComponent = rerender(
        <TextField placeholder={defaultPlaceHolder} onChange={onChangeStub} id="test" debounceRate={200} ref={ref} />
      );
    });
    expect(ref.current.classList.contains("input")).toBeTruthy();
  });

  it("should call the debounced function after time passed (fake timers)", () => {
    const { rerender } = inputComponent;
    const debounceTime = 200;
    act(() => {
      inputComponent = rerender(
        <TextField placeholder={defaultPlaceHolder} onChange={onChangeStub} id="test" debounceRate={debounceTime} />
      );
    });

    const value = "Value of input";
    const input = screen.getByPlaceholderText(defaultPlaceHolder);
    act(() => {
      fireEvent.change(input, { target: { value } });
    });
    vi.advanceTimersByTime(debounceTime + 1);
    expect(onChangeStub.mock.calls.length).toEqual(1);
  });

  it("should be disabled", () => {
    const { rerender } = inputComponent;
    act(() => {
      inputComponent = rerender(
        <TextField placeholder={defaultPlaceHolder} onChange={onChangeStub} id="test" disabled />
      );
    });
    const input = screen.getByPlaceholderText(defaultPlaceHolder);
    expect(input).toBeDisabled();
  });

  it("title should be available", () => {
    const { rerender, getByText } = inputComponent;
    const title = "Title";
    act(() => {
      rerender(<TextField placeholder={defaultPlaceHolder} onChange={onChangeStub} id="test" disabled title={title} />);
    });
    const titleElement = getByText(title);
    expect(titleElement).toBeTruthy();
  });

  it("title should not be available", () => {
    const { rerender, queryByText } = inputComponent;
    const title = "My Awesome Heading";
    act(() => {
      rerender(<TextField placeholder={defaultPlaceHolder} onChange={onChangeStub} id="test" disabled />);
    });
    const titleElement = queryByText(title);
    expect(titleElement).toBeFalsy();
  });

  it("should display an icon", () => {
    const { rerender, queryByLabelText } = inputComponent;
    act(() => {
      rerender(
        <TextField
          placeholder={defaultPlaceHolder}
          onChange={onChangeStub}
          id="test"
          icon="test"
          iconLabel="Primary Icon"
        />
      );
    });

    const icon = queryByLabelText("Primary Icon");
    expect(icon).toBeTruthy();
  });

  it("should not display icon", () => {
    const { rerender, queryByLabelText } = inputComponent;
    act(() => {
      rerender(<TextField placeholder={defaultPlaceHolder} onChange={onChangeStub} id="test" />);
    });

    const icon = queryByLabelText("test-icon");
    expect(icon).toBeFalsy();
  });

  describe("char count and limit", () => {
    it("should display char count on initial", () => {
      const { rerender, container } = inputComponent;
      const value = "hello";
      act(() => {
        rerender(
          <TextField
            placeholder={defaultPlaceHolder}
            onChange={onChangeStub}
            id="char-count-test"
            showCharCount
            value={value}
          />
        );
      });

      const charCount = container.querySelector(".counter");
      expect(parseInt(charCount.textContent, 10)).toBe(value.length);
    });

    it("should display char count and max length on initial", () => {
      const { rerender, getByText } = inputComponent;
      const value = "hello";
      act(() => {
        rerender(
          <TextField
            placeholder={defaultPlaceHolder}
            onChange={onChangeStub}
            id="char-count-test"
            showCharCount
            value={value}
            maxLength={10}
          />
        );
      });

      expect(getByText(`${value.length}/10`)).toBeTruthy();
    });

    it("char count should display correctly after changing value", () => {
      const { rerender, container } = inputComponent;
      let value = "hello";
      act(() => {
        rerender(
          <TextField
            placeholder={defaultPlaceHolder}
            onChange={onChangeStub}
            id="char-count-test"
            showCharCount
            value={value}
          />
        );
      });

      const input = screen.getByPlaceholderText(defaultPlaceHolder);
      value = "Value of input";
      act(() => {
        fireEvent.change(input, { target: { value } });
      });

      const charCount = container.querySelector(".counter");
      expect(parseInt(charCount.textContent, 10)).toEqual(value.length);
    });

    it("should prevent typing when character limit is reached and allowExceedingMaxLength is false", () => {
      const { rerender } = inputComponent;
      act(() => {
        rerender(
          <TextField placeholder={defaultPlaceHolder} showCharCount maxLength={5} allowExceedingMaxLength={false} />
        );
      });

      const input = screen.getByPlaceholderText(defaultPlaceHolder);
      // This correctly tests the maxLength attribute be properly set on the input element
      // Using fireEvent bypasses the maxLength where a user wouldn't:
      // https://github.com/testing-library/user-event/issues/591#issuecomment-517816296
      expect(input).toHaveAttribute("maxlength", "5");
    });

    it("should allow typing beyond character limit when allowExceedingMaxLength is true", () => {
      const { rerender, getByText } = inputComponent;
      act(() => {
        rerender(
          <TextField placeholder={defaultPlaceHolder} showCharCount maxLength={5} allowExceedingMaxLength={true} />
        );
      });

      const input = screen.getByPlaceholderText(defaultPlaceHolder);
      act(() => {
        fireEvent.change(input, { target: { value: "123456" } });
      });

      expect(input).toHaveValue("123456");
      expect(input).not.toHaveAttribute("maxlength");

      expect(getByText("6/5")).toBeTruthy();
    });
  });

  describe("validation text", () => {
    it("should not show validation", () => {
      const { queryByLabelText } = inputComponent;
      const validationTextNode = queryByLabelText(TextFieldAriaLabel.VALIDATION_TEXT);
      expect(validationTextNode).toBeNull();
    });
  });

  describe("types", () => {
    it("default type should be text", () => {
      const input = screen.getByPlaceholderText(defaultPlaceHolder);
      expect(input.type).toBe("text");
    });

    it("type should be password", () => {
      const { rerender } = inputComponent;
      act(() => {
        inputComponent = rerender(
          <TextField placeholder={defaultPlaceHolder} onChange={onChangeStub} id="test" type="password" />
        );
      });
      const input = screen.getByPlaceholderText(defaultPlaceHolder);
      expect(input.type).toBe("password");
    });

    it("type should be tel", () => {
      const { rerender } = inputComponent;
      act(() => {
        inputComponent = rerender(
          <TextField placeholder={defaultPlaceHolder} onChange={onChangeStub} id="test" type="tel" />
        );
      });
      const input = screen.getByPlaceholderText(defaultPlaceHolder);
      expect(input.type).toBe("tel");
    });

    it("type should be url", () => {
      const { rerender } = inputComponent;
      act(() => {
        inputComponent = rerender(
          <TextField placeholder={defaultPlaceHolder} onChange={onChangeStub} id="test" type="url" />
        );
      });
      const input = screen.getByPlaceholderText(defaultPlaceHolder);
      expect(input.type).toBe("url");
    });

    it("type should be email", () => {
      const { rerender } = inputComponent;
      act(() => {
        inputComponent = rerender(
          <TextField placeholder={defaultPlaceHolder} onChange={onChangeStub} id="test" type="email" />
        );
      });
      const input = screen.getByPlaceholderText(defaultPlaceHolder);
      expect(input.type).toBe("email");
    });
  });
  describe("autocomplete", () => {
    it("should add autocomplete attr and set it to on", () => {
      const { container } = render(
        <TextField placeholder={defaultPlaceHolder} onChange={onChangeStub} id="test" autoComplete="on" />
      );
      const element = container.querySelector('[autocomplete="on"]');
      expect(element).toBeTruthy();
    });

    it("should add autocomplete attr and set it to off", () => {
      const { container } = render(
        <TextField placeholder={defaultPlaceHolder} onChange={onChangeStub} id="test" autoComplete="off" />
      );
      const element = container.querySelector('[autocomplete="off"]');
      expect(element).toBeTruthy();
    });
  });

  it("should trim the value if trim is true", () => {
    const { rerender } = inputComponent;
    act(() => {
      inputComponent = rerender(<TextField placeholder={defaultPlaceHolder} onChange={onChangeStub} id="test" trim />);
    });
    const input = screen.getByPlaceholderText(defaultPlaceHolder);
    const value = "Value of input      ";
    act(() => {
      fireEvent.change(input, { target: { value } });
    });
    expect(input.value).toBe(value.trim());
  });

  describe("validation text association", () => {
    it("should point aria-describedby at the rendered validation text element", () => {
      const { container } = render(
        <TextField onChange={onChangeStub} id="described" validation={{ status: "error", text: "Invalid Email" }} />
      );
      const input = container.querySelector("#described");

      expect(input.getAttribute("aria-describedby")).toBe("described-validation-text");
      expect(container.querySelector("#described-validation-text").textContent).toBe("Invalid Email");
    });

    it("should associate the required error text once the field is blurred while empty", () => {
      const { container } = render(
        <TextField onChange={onChangeStub} id="described" required requiredErrorText="This field is required" />
      );
      const input = container.querySelector("#described");
      act(() => {
        fireEvent.blur(input, { target: { value: "" } });
      });

      expect(input.getAttribute("aria-describedby")).toBe("described-validation-text");
      expect(container.querySelector("#described-validation-text").textContent).toBe("This field is required");
    });

    it("should compose the validation text id with the char count text id", () => {
      const { container } = render(
        <TextField
          onChange={onChangeStub}
          id="described"
          showCharCount
          maxLength={5}
          allowExceedingMaxLength
          validation={{ status: "error", text: "Invalid Email" }}
        />
      );

      expect(container.querySelector("#described").getAttribute("aria-describedby")).toBe(
        "described-validation-text described-char-count-text"
      );
    });

    it("should describe the input with the char count and limit, updating as the user types", () => {
      const { container } = render(<TextField id="described" showCharCount maxLength={20} value="hello" />);
      const input = container.querySelector("#described");

      expect(input.getAttribute("aria-describedby")).toBe("described-char-count-text");
      expect(container.querySelector("#described-char-count-text").textContent).toBe("5 out of 20");

      act(() => {
        fireEvent.change(input, { target: { value: "hello world" } });
      });

      expect(input).toHaveAccessibleDescription("11 out of 20");
    });

    it("should describe the input with the char count when allowExceedingMaxLength is set", () => {
      const { container } = render(
        <TextField id="described" showCharCount maxLength={5} allowExceedingMaxLength value="too long" />
      );

      expect(container.querySelector("#described").getAttribute("aria-describedby")).toBe("described-char-count-text");
      expect(container.querySelector("#described-char-count-text").textContent).toBe("8 out of 5");
    });

    it("should state the character limit only once in the input's description", () => {
      const { container } = render(<TextField id="described" showCharCount maxLength={255} value="abc" />);
      const input = container.querySelector("#described");

      expect(input).toHaveAccessibleDescription("3 out of 255");
    });

    it("should hide the visible count from assistive technology so the count is read only once", () => {
      const { container } = render(<TextField id="described" showCharCount maxLength={20} value="hello" />);

      expect(container.querySelector(".counter [aria-hidden='true']").textContent).toBe("5/20");
    });

    it("should not give the char counter an accessible name", () => {
      const { container } = render(<TextField id="described" showCharCount maxLength={5} />);

      expect(container.querySelector(".counter").hasAttribute("aria-label")).toBe(false);
    });

    it("should not reference a char count description when there is no maxLength", () => {
      const { container } = render(<TextField id="described" showCharCount value="hello" />);

      expect(container.querySelector("#described").hasAttribute("aria-describedby")).toBe(false);
      expect(container.querySelector(".counter").textContent).toBe("5");
    });

    it("should not reference a missing element when allowExceedingMaxLength is set without showCharCount", () => {
      const { container } = render(<TextField id="described" maxLength={5} allowExceedingMaxLength />);

      expect(container.querySelector("#described").hasAttribute("aria-describedby")).toBe(false);
    });

    it("should not set aria-describedby when there is no validation text", () => {
      const { container } = render(<TextField onChange={onChangeStub} id="described" />);

      expect(container.querySelector("#described").hasAttribute("aria-describedby")).toBe(false);
    });

    it("should omit aria-owns and aria-activedescendant when they are empty", () => {
      const { container } = render(<TextField onChange={onChangeStub} id="described" />);
      const input = container.querySelector("#described");

      expect(input.hasAttribute("aria-owns")).toBe(false);
      expect(input.hasAttribute("aria-activedescendant")).toBe(false);
    });
  });

  describe("input role", () => {
    it("should not render an empty role attribute on the input when there is no search results container", () => {
      const { container } = render(<TextField id="no-role" />);

      expect(container.querySelector("#no-role").hasAttribute("role")).toBe(false);
    });

    it("should render the combobox role on the input when a search results container is given", () => {
      const { container } = render(<TextField id="with-role" searchResultsContainerId="results" />);
      const input = container.querySelector("#with-role");

      expect(input.getAttribute("role")).toBe("combobox");
      expect(input.getAttribute("aria-owns")).toBe("results");
    });
  });

  describe("controlled", () => {
    it("should call onChange with the new value when controlled is true", () => {
      const handleChange = vi.fn();
      render(<TextField placeholder="Enter text" onChange={handleChange} value="value" controlled />);

      const input = screen.getByPlaceholderText("Enter text");
      expect(input.value).toBe("value");

      fireEvent.change(input, { target: { value: "new value" } });

      expect(handleChange).toHaveBeenCalledTimes(1);
      expect(handleChange).toHaveBeenCalledWith("new value", expect.anything());
    });
  });

  describe("accessible name", () => {
    it("should not render an empty aria-label when there is no inputAriaLabel or placeholder", () => {
      const { container } = render(<TextField id="no-name" />);

      expect(container.querySelector("#no-name").hasAttribute("aria-label")).toBe(false);
    });

    it("should name the input by its visible title when an explicit id is provided", () => {
      const { container } = render(<TextField id="title-name" title="Board name" placeholder="My first project" />);
      const input = container.querySelector("#title-name");

      expect(input).not.toHaveAttribute("aria-label");
      expect(screen.getByLabelText("Board name")).toBe(input);
    });

    it("should keep the placeholder as aria-label when there is a title but no explicit id", () => {
      const { container } = render(<TextField title="Board name" placeholder="My first project" />);

      expect(container.querySelector("#input")).toHaveAttribute("aria-label", "My first project");
    });

    it("should keep inputAriaLabel over the title", () => {
      const { container } = render(
        <TextField
          id="explicit-name"
          title="Board name"
          placeholder="My first project"
          inputAriaLabel="Board name, required"
        />
      );

      expect(container.querySelector("#explicit-name")).toHaveAttribute("aria-label", "Board name, required");
    });

    it("should use the placeholder as aria-label when there is an id but no title", () => {
      const { container } = render(<TextField id="no-title" placeholder="Search" />);

      expect(container.querySelector("#no-title")).toHaveAttribute("aria-label", "Search");
    });
  });

  describe("required error with externally set value", () => {
    const requiredErrorText = "This field is required";

    const renderBlurredRequiredField = (controlled: boolean) => {
      const utils = render(
        <TextField
          onChange={onChangeStub}
          id="required"
          required
          requiredErrorText={requiredErrorText}
          value=""
          controlled={controlled}
        />
      );
      const input = utils.container.querySelector("#required");
      act(() => {
        fireEvent.blur(input, { target: { value: "" } });
      });
      return { ...utils, input };
    };

    it.each([true, false])(
      "should clear the required error when value is set from outside (controlled=%s)",
      controlled => {
        const { input, rerender, queryByText } = renderBlurredRequiredField(controlled);
        expect(input.getAttribute("aria-invalid")).toBe("true");
        expect(queryByText(requiredErrorText)).toBeTruthy();

        rerender(
          <TextField
            onChange={onChangeStub}
            id="required"
            required
            requiredErrorText={requiredErrorText}
            value="Filled from outside"
            controlled={controlled}
          />
        );

        expect(input.value).toBe("Filled from outside");
        expect(input.getAttribute("aria-invalid")).toBe("false");
        expect(input.hasAttribute("aria-describedby")).toBe(false);
        expect(queryByText(requiredErrorText)).toBeNull();
      }
    );

    it("should show the required error again when value is cleared from outside after blur", () => {
      const { input, rerender, queryByText } = renderBlurredRequiredField(true);
      const renderWithValue = (value: string) =>
        rerender(
          <TextField
            onChange={onChangeStub}
            id="required"
            required
            requiredErrorText={requiredErrorText}
            value={value}
            controlled
          />
        );

      renderWithValue("Filled from outside");
      expect(input.getAttribute("aria-invalid")).toBe("false");

      renderWithValue("");
      expect(input.getAttribute("aria-invalid")).toBe("true");
      expect(queryByText(requiredErrorText)).toBeTruthy();
    });
  });
});

describe("TextField clear icon keyboard activation", () => {
  afterEach(() => {
    cleanup();
  });

  it.each(["{space}", "{enter}"])("should clear and refocus the input on %s without typing into it", key => {
    const { container } = render(
      <TextField value="Project 1" icon="close" iconLabel="Clear" clearOnIconClick id="clearable" />
    );
    const input = container.querySelector("#clearable") as HTMLInputElement;
    const clearIcon = screen.getByRole("button", { name: "Clear" });

    clearIcon.focus();
    userEvent.keyboard(key);

    expect(input.value).toBe("");
    expect(document.activeElement).toBe(input);
  });

  it("should prevent the Space default action on the clear icon", () => {
    render(<TextField value="Project 1" icon="close" iconLabel="Clear" clearOnIconClick id="clearable" />);
    const clearIcon = screen.getByRole("button", { name: "Clear" });

    expect(fireEvent.keyDown(clearIcon, { key: " " })).toBe(false);
  });
});
