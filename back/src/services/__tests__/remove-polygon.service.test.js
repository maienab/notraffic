import { jest } from "@jest/globals";

const mockDestroy = jest.fn();

jest.unstable_mockModule("../../models/polygon.model.js", () => ({
  default: {
    destroy: mockDestroy,
  },
}));

const { removePolygon } = await import("../polygon.services.js");

describe("removePolygon service", () => {
  afterEach(() => {
    jest.restoreAllMocks();
    mockDestroy.mockReset();
  });

  it("should return true when polygon is successfully deleted", async () => {
    mockDestroy.mockResolvedValue(1);

    const result = await removePolygon(123);

    expect(mockDestroy).toHaveBeenCalledWith({ where: { id: 123 } });
    expect(result).toBe(true);
  });

  it("should return false when no polygon is deleted (not found)", async () => {
    mockDestroy.mockResolvedValue(0);

    const result = await removePolygon(999);

    expect(mockDestroy).toHaveBeenCalledWith({ where: { id: 999 } });
    expect(result).toBe(false);
  });

  it("should throw an error when destroy fails", async () => {
    mockDestroy.mockRejectedValue(new Error("DB error"));

    await expect(removePolygon(777)).rejects.toThrow(
      "Failed to delete polygon from database."
    );
  });
});
