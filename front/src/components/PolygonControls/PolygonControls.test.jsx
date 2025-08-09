import { render, screen } from "@testing-library/react";
import userEventLib from "@testing-library/user-event";
import PolygonControls from "./PolygonControls";

const user = userEventLib.setup ? userEventLib.setup() : userEventLib;

const renderControls = (overrides = {}) => {
  const props = {
    isPolygonComplete: false,
    points: [],
    onComplete: jest.fn(),
    onReset: jest.fn(),
    onSave: jest.fn(),
    ...overrides,
  };
  render(<PolygonControls {...props} />);
  const saveBtn = screen.getByRole("button", { name: /save to db/i });
  const completeBtn = screen.getByRole("button", { name: /complete polygon/i });
  const resetBtn = screen.getByRole("button", { name: /reset/i });
  return { props, saveBtn, completeBtn, resetBtn };
};

describe("PolygonControls", () => {
  test("not complete & <3 points → Save disabled, Complete disabled, Reset enabled", () => {
    const { saveBtn, completeBtn, resetBtn } = renderControls({
      isPolygonComplete: false,
      points: [
        [0, 0],
        [1, 1],
      ],
    });

    expect(saveBtn).toBeDisabled();
    expect(completeBtn).toBeDisabled();
    expect(resetBtn).toBeEnabled();
  });

  test("not complete & ≥3 points → Save disabled, Complete enabled, click fires onComplete", async () => {
    const { completeBtn, saveBtn, props } = renderControls({
      isPolygonComplete: false,
      points: [
        [0, 0],
        [1, 1],
        [2, 2],
      ],
    });

    expect(saveBtn).toBeDisabled();
    expect(completeBtn).toBeEnabled();

    await user.click(completeBtn);
    expect(props.onComplete).toHaveBeenCalledTimes(1);
  });

  test("complete → Save enabled, Complete disabled, click fires onSave", async () => {
    const { saveBtn, completeBtn, props } = renderControls({
      isPolygonComplete: true,
      points: [
        [0, 0],
        [1, 1],
        [2, 2],
      ],
    });

    expect(saveBtn).toBeEnabled();
    expect(completeBtn).toBeDisabled();

    await user.click(saveBtn);
    expect(props.onSave).toHaveBeenCalledTimes(1);
  });

  test("Reset is always enabled and calls onReset", async () => {
    const { resetBtn, props } = renderControls({
      isPolygonComplete: false,
      points: [],
    });

    expect(resetBtn).toBeEnabled();
    await user.click(resetBtn);
    expect(props.onReset).toHaveBeenCalledTimes(1);
  });

  test("disabled buttons do not trigger handlers", async () => {
    const { saveBtn, completeBtn, props } = renderControls({
      isPolygonComplete: false,
      points: [
        [0, 0],
        [1, 1],
      ],
    });

    await user.click(saveBtn);
    await user.click(completeBtn);

    expect(props.onSave).not.toHaveBeenCalled();
    expect(props.onComplete).not.toHaveBeenCalled();
  });
});
