import { jest } from "@jest/globals";

const mockCreate = jest.fn();

jest.unstable_mockModule("../../models/polygon.model.js", () => ({
  default: {
    create: mockCreate,
  },
}));

const { addPolygon } = await import("../polygon.services.js");

describe("addPolygon service", () => {
  afterEach(() => {
    jest.restoreAllMocks();
    mockCreate.mockReset();
  });

  it("should return the new polygon ID when creation is successful", async () => {
    mockCreate.mockResolvedValue({ id: 123 });

    const points = [
      [1, 2],
      [3, 4],
    ];
    const name = "Test Polygon";

    const result = await addPolygon(points, name);

    expect(mockCreate).toHaveBeenCalledWith({ name, points });
    expect(result).toBe(123);
  });

  it("should throw an error when creation fails", async () => {
    mockCreate.mockRejectedValue(new Error("DB failure"));

    const points = [
      [5, 6],
      [7, 8],
    ];
    const name = "Broken Polygon";

    await expect(addPolygon(points, name)).rejects.toThrow(
      "Failed to create polygon in database."
    );
  });
});
