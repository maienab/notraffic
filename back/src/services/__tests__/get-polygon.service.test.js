import {
  jest,
  describe,
  it,
  expect,
  afterEach,
  beforeEach,
} from "@jest/globals";

jest.unstable_mockModule("../../models/polygon.model.js", () => ({
  default: { findAll: jest.fn() },
}));

const { default: Polygon } = await import("../../models/polygon.model.js");
const { getPolygons } = await import("../polygon.services.js");

describe("Service - getPolygons", () => {
  it("should return list of polygons successfully", async () => {
    const fakePolygons = [
      {
        id: 1,
        name: "Polygon A",
        points: [
          [0, 0],
          [1, 1],
        ],
      },
      {
        id: 2,
        name: "Polygon B",
        points: [
          [2, 2],
          [3, 3],
        ],
      },
    ];

    Polygon.findAll.mockResolvedValue(fakePolygons);

    const result = await getPolygons();

    expect(Polygon.findAll).toHaveBeenCalledWith({
      attributes: ["id", "name", "points"],
    });
    expect(result).toEqual(fakePolygons);
  });

  it("should throw error if Polygon.findAll fails", async () => {
    Polygon.findAll.mockRejectedValue(new Error("DB crash"));

    await expect(getPolygons()).rejects.toThrow(
      "Failed to retrieve polygons from database."
    );
  });
});
