import { jest } from "@jest/globals";

// Mocks
const mockRemovePolygon = jest.fn();
const mockValidateDeleteReq = jest.fn();

jest.unstable_mockModule("../../services/polygon.services.js", () => ({
  removePolygon: mockRemovePolygon,
  getPolygons: jest.fn(),
  addPolygon: jest.fn(),
}));

jest.unstable_mockModule(
  "../../validations/polygon.delete.validation.js",
  () => ({
    validateDeleteReq: mockValidateDeleteReq,
  })
);

const { deletePolygon } = await import("../polygon.controllers.js");

describe("Polygon Controller - deletePolygon", () => {
  let req, res;

  beforeEach(() => {
    req = { params: {} };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
    jest.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
    mockRemovePolygon.mockReset();
    mockValidateDeleteReq.mockReset();
  });

  it("returns 200 when polygon is successfully deleted", async () => {
    req.params = { id: "123" };
    mockValidateDeleteReq.mockReturnValue(true);
    mockRemovePolygon.mockResolvedValue(true);

    await deletePolygon(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({
      success: true,
      message: "Polygon deleted successfully",
    });
  });

  it("returns 400 for invalid request params", async () => {
    req.params = { id: "not-a-number" };
    mockValidateDeleteReq.mockReturnValue(false);

    await deletePolygon(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message:
        "Invalid request: 'id' must be a numeric value and the only param.",
    });
  });

  it("returns 404 if polygon was not found or already deleted", async () => {
    req.params = { id: "999" };
    mockValidateDeleteReq.mockReturnValue(true);
    mockRemovePolygon.mockResolvedValue(false);

    await deletePolygon(req, res);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: `Polygon with ID 999 not found or already deleted.`,
    });
  });

  it("returns 500 if removePolygon throws an error", async () => {
    req.params = { id: "123" };
    mockValidateDeleteReq.mockReturnValue(true);
    mockRemovePolygon.mockRejectedValue(new Error("DB crash"));

    await deletePolygon(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: "Failed to delete polygon due to server error",
    });
  });
});
