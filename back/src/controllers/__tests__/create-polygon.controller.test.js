import { jest } from "@jest/globals";

const mockAddPolygon = jest.fn();
const mockValidatePostReq = jest.fn();

jest.unstable_mockModule("../../services/polygon.services.js", () => ({
  addPolygon: mockAddPolygon,
  getPolygons: jest.fn(),
  removePolygon: jest.fn(),
}));

jest.unstable_mockModule(
  "../../validations/polygon.create.validation.js",
  () => ({
    validatePostReq: mockValidatePostReq,
  })
);

const { createPolygon } = await import("../polygon.controllers.js");

describe("Polygon Controller - createPolygon", () => {
  let req, res;

  beforeEach(() => {
    req = { body: {} };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
    jest.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
    mockAddPolygon.mockReset();
    mockValidatePostReq.mockReset();
  });

  it("returns 201 when polygon is created successfully", async () => {
    req.body = {
      name: "P1",
      points: [
        [1, 2],
        [3, 4],
      ],
    };

    mockValidatePostReq.mockReturnValue(true);
    mockAddPolygon.mockResolvedValue(42);

    await createPolygon(req, res);

    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith({
      success: true,
      message: "Polygon created successfully.",
      id: 42,
    });
  });

  it("returns 400 for invalid input", async () => {
    req.body = { name: "", points: "invalid" };
    mockValidatePostReq.mockReturnValue(false);

    await createPolygon(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message:
        "Invalid input: 'name' must be a string and 'points' must be a valid [x, y] array.",
    });
  });

  it("returns 500 if addPolygon returns falsy value", async () => {
    req.body = {
      name: "No ID",
      points: [
        [1, 1],
        [2, 2],
      ],
    };

    mockValidatePostReq.mockReturnValue(true);
    mockAddPolygon.mockResolvedValue(null);

    await createPolygon(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({
      error: "Polygon creation failed without an exception. Please try again.",
    });
  });

  it("returns 500 if addPolygon throws an error", async () => {
    req.body = {
      name: "Crash",
      points: [
        [1, 1],
        [2, 2],
      ],
    };

    mockValidatePostReq.mockReturnValue(true);
    mockAddPolygon.mockRejectedValue(new Error("DB Error"));

    await createPolygon(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: "Failed to create polygon due to server error.",
    });
  });
});
