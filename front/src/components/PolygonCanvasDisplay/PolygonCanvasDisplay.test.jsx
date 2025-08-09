import { render, screen } from "@testing-library/react";
import userEventLib from "@testing-library/user-event";
import PolygonCanvasDisplay from "./PolygonCanvasDisplay";
import {
  drawObjects,
  CANVAS_WIDTH,
  CANVAS_HEIGHT,
} from "../../utils/canvasUtils";

jest.mock("../../utils/canvasUtils", () => ({
  CANVAS_WIDTH: 800,
  CANVAS_HEIGHT: 600,
  drawObjects: jest.fn(),
}));

const user = userEventLib.setup ? userEventLib.setup() : userEventLib;

const mkImage = (complete = true) => ({ complete });

describe("PolygonCanvasDisplay", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test("renders a canvas with given width/height and wires onClick", async () => {
    const onCanvasClick = jest.fn();
    render(
      <PolygonCanvasDisplay
        points={[]}
        onCanvasClick={onCanvasClick}
        imageLoaded={false}
      />
    );

    const canvas = screen.getByRole("img", { name: /polygon canvas/i });
    expect(canvas).toBeInTheDocument();
    expect(canvas).toHaveAttribute("width", String(CANVAS_WIDTH));
    expect(canvas).toHaveAttribute("height", String(CANVAS_HEIGHT));

    await user.click(canvas);
    expect(onCanvasClick).toHaveBeenCalledTimes(1);
  });

  test("does NOT call drawObjects when imageLoaded is false", () => {
    render(
      <PolygonCanvasDisplay
        points={[[0, 0]]}
        imageLoaded={false}
        image={mkImage(true)}
      />
    );
    expect(drawObjects).not.toHaveBeenCalled();
  });

  test("does NOT call drawObjects when image is missing or incomplete", () => {
    const { rerender } = render(
      <PolygonCanvasDisplay
        points={[[0, 0]]}
        imageLoaded={true}
        image={undefined}
      />
    );
    expect(drawObjects).not.toHaveBeenCalled();

    rerender(
      <PolygonCanvasDisplay
        points={[[0, 0]]}
        imageLoaded={true}
        image={mkImage(false)}
      />
    );
    expect(drawObjects).not.toHaveBeenCalled();
  });

  test("calls drawObjects when imageLoaded and image.complete are true", () => {
    const points = [
      [1, 2],
      [3, 4],
    ];
    const allPoints = [{ id: 7, name: "poly", points: [[0, 0]] }];
    const image = mkImage(true);

    render(
      <PolygonCanvasDisplay
        points={points}
        allPoints={allPoints}
        imageLoaded={true}
        image={image}
      />
    );

    expect(drawObjects).toHaveBeenCalledTimes(1);
    const [refArg, pointsArg, imageArg, allPointsArg] =
      drawObjects.mock.calls[0];

    const canvas = screen.getByRole("img", { name: /polygon canvas/i });
    expect(refArg).toHaveProperty("current", canvas);
    expect(pointsArg).toEqual(points);
    expect(imageArg).toBe(image);
    expect(allPointsArg).toEqual(allPoints);
  });

  test("re-draws when points change", () => {
    const image = mkImage(true);
    const { rerender } = render(
      <PolygonCanvasDisplay
        points={[[0, 0]]}
        imageLoaded={true}
        image={image}
        allPoints={[]}
      />
    );
    expect(drawObjects).toHaveBeenCalledTimes(1);

    rerender(
      <PolygonCanvasDisplay
        points={[
          [0, 0],
          [1, 1],
        ]} // changed
        imageLoaded={true}
        image={image}
        allPoints={[]}
      />
    );
    expect(drawObjects).toHaveBeenCalledTimes(2);
  });
});
