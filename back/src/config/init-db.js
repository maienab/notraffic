import sequelize from "./db.js";

export const initDatabase = async () => {
  try {
    await sequelize.authenticate();
    console.log("Database connected.");

    await sequelize.sync();
    console.log("All models synced (tables created if not exist).");
  } catch (error) {
    console.error("Database sync error:", error.message);
  }
};
