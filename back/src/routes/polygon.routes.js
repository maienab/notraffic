import express from "express";
import {
  createPolygon,
  deletePolygon,
  getAllPolygons,
} from "../controllers/polygon.controllers.js";

const polygonRoutes = express.Router();

polygonRoutes.post("/", createPolygon);
polygonRoutes.delete("/:id", deletePolygon);
polygonRoutes.get("/", getAllPolygons);

export default polygonRoutes;
