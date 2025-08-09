import { jest } from "@jest/globals";

const mockGetPolygons = jest.fn();
const mockAddPolygon = jest.fn();
const mockRemovePolygon = jest.fn();

jest.unstable_mockModule("../../services/polygon.services.js", () => ({
  getPolygons: mockGetPolygons,
  addPolygon: mockAddPolygon,
  removePolygon: mockRemovePolygon,
}));

const { getAllPolygons } = await import("../polygon.controllers.js");

describe("getAllPolygons controller", () => {
  let req, res;

  beforeEach(() => {
    req = {};
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
  });

  afterEach(() => {
    mockGetPolygons.mockReset();
  });

  it("should return 200 with polygon data on success", async () => {
    const mockPolygons = [
      {
        id: 1,
        name: "P1",
        points: [
          [1, 2],
          [3, 4],
        ],
      },
    ];

    mockGetPolygons.mockResolvedValue(mockPolygons);

    await getAllPolygons(req, res);

    expect(mockGetPolygons).toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({
      success: true,
      data: mockPolygons,
    });
  });

  it("should return 500 if getPolygons throws an error", async () => {
    mockGetPolygons.mockRejectedValue(new Error("DB failure"));

    await getAllPolygons(req, res);

    expect(mockGetPolygons).toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: "Failed to retrieve polygons.",
    });
  });
});
