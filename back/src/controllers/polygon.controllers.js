import {
  addPolygon,
  getPolygons,
  removePolygon,
} from "../services/polygon.services.js";
import { validatePostReq } from "../validations/polygon.create.validation.js";
import { validateDeleteReq } from "../validations/polygon.delete.validation.js";

export const getAllPolygons = async (req, res) => {
  try {
    const polygons = await getPolygons();
    return res.status(200).json({
      success: true,
      data: polygons,
    });
  } catch (error) {
    console.error("Error fetching polygons:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to retrieve polygons.",
    });
  }
};

export const createPolygon = async (req, res) => {
  try {
    const isValid = validatePostReq(req.body);
    if (!isValid) {
      return res.status(400).json({
        success: false,
        message:
          "Invalid input: 'name' must be a string and 'points' must be a valid [x, y] array.",
      });
    }
    const { points, name } = req.body;
    const polygonId = await addPolygon(points, name);
    if (polygonId) {
      return res.status(201).json({
        success: true,
        message: "Polygon created successfully.",
        id: polygonId,
      });
    } else {
      return res.status(500).json({
        error:
          "Polygon creation failed without an exception. Please try again.",
      });
    }
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Failed to create polygon due to server error.",
    });
  }
};

export const deletePolygon = async (req, res) => {
  try {
    const isValid = validateDeleteReq(req.params);
    if (!isValid) {
      return res.status(400).json({
        success: false,
        message:
          "Invalid request: 'id' must be a numeric value and the only param.",
      });
    }
    const { id } = req.params;
    const deleted = await removePolygon(id);
    if (deleted) {
      return res.status(200).json({
        success: true,
        message: "Polygon deleted successfully",
      });
    } else {
      return res.status(404).json({
        success: false,
        message: `Polygon with ID ${id} not found or already deleted.`,
      });
    }
  } catch (err) {
    console.error("Delete error:", err);
    return res.status(500).json({
      success: false,
      message: "Failed to delete polygon due to server error",
    });
  }
};
