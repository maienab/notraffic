import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Polygon = sequelize.define(
  "Polygon",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    points: {
      type: DataTypes.JSONB,
      allowNull: false,
    },
  },
  {
    tableName: "polygons",
    timestamps: true,
  }
);

export default Polygon;
