import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";

import { loadImage } from "../../utils/imageUtils";
import { loadPolygons } from "../../utils/polygonUtils";
import { postPolygon } from "../../services/polygonService";
import { sleep } from "../../utils/delay";

import PolygonCanvas from "./PolygonCanvas";

jest.mock("react-top-loading-bar", () => {
  const React = require("react");
  return React.forwardRef((_props, ref) => {
    React.useImperativeHandle(ref, () => ({
      continuousStart: jest.fn(),
      complete: jest.fn(),
    }));
    return <div data-testid="loading-bar" />;
  });
});

jest.mock("../PolygonCanvasDisplay/PolygonCanvasDisplay", () => {
  return ({ onCanvasClick }) => (
    <button
      data-testid="canvas"
      onClick={(e) =>
        onCanvasClick({
          ...e,
          clientX: 110,
          clientY: 210,
          target: {
            getBoundingClientRect: () => ({
              left: 10,
              top: 10,
              width: 100,
              height: 100,
            }),
          },
        })
      }
    >
      canvas
    </button>
  );
});

jest.mock("../PolygonControls/PolygonControls", () => {
  return ({ onComplete, onReset, onSave }) => (
    <div>
      <button data-testid="complete" onClick={onComplete}>
        Complete
      </button>
      <button data-testid="reset" onClick={onReset}>
        Reset
      </button>
      <button data-testid="save" onClick={onSave}>
        Save
      </button>
    </div>
  );
});

jest.mock("../PolygonList/PolygonList", () => {
  return () => <div data-testid="polygon-list" />;
});

jest.mock("../../utils/imageUtils", () => ({ loadImage: jest.fn() }));
jest.mock("../../utils/polygonUtils", () => ({ loadPolygons: jest.fn() }));
jest.mock("../../services/polygonService", () => ({ postPolygon: jest.fn() }));
jest.mock("../../utils/delay", () => ({ sleep: jest.fn() }));

beforeEach(() => {
  jest.clearAllMocks();

  loadImage.mockResolvedValue({ src: "blob://image" });

  loadPolygons.mockImplementation((setAllPoints) => {
    setAllPoints?.([{ id: 5 }, { id: 10 }]);
    return Promise.resolve();
  });

  postPolygon.mockResolvedValue({ ok: true, id: 11 });

  sleep.mockResolvedValue(undefined);

  jest.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  jest.restoreAllMocks();
});

// ---- Tests ----

test("blocks completion with fewer than 3 points", async () => {
  const alertSpy = jest.spyOn(window, "alert").mockImplementation(() => {});

  render(<PolygonCanvas />);

  await waitFor(() => expect(loadImage).toHaveBeenCalled());

  // Add 2 points only
  fireEvent.click(screen.getByTestId("canvas"));
  fireEvent.click(screen.getByTestId("canvas"));

  // Try to complete with only 2 points
  fireEvent.click(screen.getByTestId("complete"));

  expect(alertSpy).toHaveBeenCalledWith(
    "A polygon requires at least 3 points."
  );
  alertSpy.mockRestore();
});

test("saves polygon after completion, assigns next id, resets, and reloads", async () => {
  const alertSpy = jest.spyOn(window, "alert").mockImplementation(() => {});

  render(<PolygonCanvas />);

  await waitFor(() => expect(loadImage).toHaveBeenCalled());
  await waitFor(() => expect(loadPolygons).toHaveBeenCalledTimes(1));

  // Add 3 points
  fireEvent.click(screen.getByTestId("canvas"));
  fireEvent.click(screen.getByTestId("canvas"));
  fireEvent.click(screen.getByTestId("canvas"));

  // Complete
  fireEvent.click(screen.getByTestId("complete"));

  // Save
  fireEvent.click(screen.getByTestId("save"));

  // postPolygon should be called with next id (existing ids: 5,10 => next 11)
  await waitFor(() => expect(postPolygon).toHaveBeenCalledTimes(1));
  const [pointsArg, idArg] = postPolygon.mock.calls[0];
  expect(Array.isArray(pointsArg)).toBe(true);
  expect(pointsArg.length).toBe(3);
  expect(idArg).toBe(11);

  // Should show success alert and reload polygons
  expect(alertSpy).toHaveBeenCalledWith("Polygon saved successfully.");
  await waitFor(() => expect(loadPolygons).toHaveBeenCalledTimes(2));

  alertSpy.mockRestore();
});

test("save guard: alerts when trying to save before completing polygon", async () => {
  const alertSpy = jest.spyOn(window, "alert").mockImplementation(() => {});

  render(<PolygonCanvas />);

  await waitFor(() => expect(loadImage).toHaveBeenCalled());

  // Add 3 points but do NOT press complete
  fireEvent.click(screen.getByTestId("canvas"));
  fireEvent.click(screen.getByTestId("canvas"));
  fireEvent.click(screen.getByTestId("canvas"));

  // Try to save without completing
  fireEvent.click(screen.getByTestId("save"));

  expect(alertSpy).toHaveBeenCalledWith("Complete the polygon before saving.");
  expect(postPolygon).not.toHaveBeenCalled();

  alertSpy.mockRestore();
});
