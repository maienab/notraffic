import { postPolygon, deletePolygon, fetchPolygons } from "./polygonService";
import api from "./api";

jest.mock("./api", () => ({
  __esModule: true,
  default: {
    post: jest.fn(),
    delete: jest.fn(),
    get: jest.fn(),
  },
}));

describe("polygon service API helpers", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("postPolygon", () => {
    it("sends transformed points and prefixed name, returns response.data", async () => {
      const polygonData = [
        { x: 1, y: 2 },
        { x: 10, y: 20 },
      ];
      const id = 7;
      const mockResponse = { data: { ok: true, id: 123 } };
      api.post.mockResolvedValueOnce(mockResponse);

      const result = await postPolygon(polygonData, id);

      expect(api.post).toHaveBeenCalledWith("/polygon", {
        points: [
          [1, 2],
          [10, 20],
        ],
        name: "P7",
      });
      expect(result).toEqual(mockResponse.data);
    });

    it("throws server response data when request fails with a response", async () => {
      const errorPayload = { message: "Validation failed" };
      api.post.mockRejectedValueOnce({ response: { data: errorPayload } });

      await expect(postPolygon([{ x: 0, y: 0 }], 1)).rejects.toEqual(
        errorPayload
      );
    });

    it('throws "Unknown error" when request fails without response', async () => {
      api.post.mockRejectedValueOnce(new Error("Network down"));

      await expect(postPolygon([{ x: 0, y: 0 }], 1)).rejects.toThrow(
        "Unknown error"
      );
    });
  });

  describe("deletePolygon", () => {
    it("returns true when API returns success: true", async () => {
      api.delete.mockResolvedValueOnce({ data: { success: true } });

      const result = await deletePolygon(99);

      expect(api.delete).toHaveBeenCalledWith("/polygon/99");
      expect(result).toBe(true);
    });

    it("throws server response data on failure", async () => {
      const errData = { code: "NOT_FOUND" };
      api.delete.mockRejectedValueOnce({ response: { data: errData } });

      await expect(deletePolygon(42)).rejects.toEqual(errData);
    });

    it('throws "Unknown error" when failure has no response', async () => {
      api.delete.mockRejectedValueOnce(new Error("timeout"));

      await expect(deletePolygon(42)).rejects.toThrow("Unknown error");
    });
  });

  describe("fetchPolygons", () => {
    it("returns data array when success is true", async () => {
      const payload = [{ id: 1 }, { id: 2 }];
      api.get.mockResolvedValueOnce({ data: { success: true, data: payload } });

      const result = await fetchPolygons();

      expect(api.get).toHaveBeenCalledWith("/polygon");
      expect(result).toEqual(payload);
    });

    it("returns false when success is false", async () => {
      api.get.mockResolvedValueOnce({ data: { success: false } });

      const result = await fetchPolygons();

      expect(result).toBe(false);
    });

    it("returns false on request error", async () => {
      api.get.mockRejectedValueOnce(new Error("boom"));

      const result = await fetchPolygons();

      expect(result).toBe(false);
    });
  });
});
