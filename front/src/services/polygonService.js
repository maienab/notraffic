import api from "./api";

export const postPolygon = async (polygonData, id) => {
  try {
    const transformedPolygon = polygonData.map((point) => [point.x, point.y]);
    const response = await api.post("/polygon", {
      points: transformedPolygon,
      name: `P${id}`,
    });

    return response.data;
  } catch (error) {
    console.error("Failed to save polygon:", error);
    throw error?.response?.data || new Error("Unknown error");
  }
};

export const deletePolygon = async (id) => {
  try {
    const response = await api.delete(`/polygon/${id}`);
    return response.data.success;
  } catch (error) {
    console.error("Failed to delete polygon:", error);
    throw error?.response?.data || new Error("Unknown error");
  }
};

export const fetchPolygons = async () => {
  try {
    const response = await api.get(`/polygon`);
    return response.data.success ? response.data.data : false;
  } catch (error) {
    console.error("Failed to fetch polygons:", error);
    return false;
  }
};
