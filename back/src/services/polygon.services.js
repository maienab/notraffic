import Polygon from "../models/polygon.model.js";

export const addPolygon = async (points, name) => {
  try {
    const newPolygon = await Polygon.create({ name, points });
    return newPolygon.id;
  } catch (error) {
    console.error("Error creating polygon:", error.message);
    throw new Error("Failed to create polygon in database.");
  }
};

export const removePolygon = async (id) => {
  try {
    const deletedCount = await Polygon.destroy({
      where: { id },
    });

    if (deletedCount === 0) {
      const message = `Polygon with ID ${id} not found.`;
      console.error(message);
      return false;
    }
    return true;
  } catch (error) {
    console.error(`Failed to delete polygon with ID ${id}:`, error);
    throw new Error("Failed to delete polygon from database.");
  }
};

export const getPolygons = async () => {
  try {
    const polygons = await Polygon.findAll({
      attributes: ["id", "name", "points"],
    });
    return polygons;
  } catch (error) {
    console.error("Error fetching polygons:", error);
    throw new Error("Failed to retrieve polygons from database.");
  }
};
