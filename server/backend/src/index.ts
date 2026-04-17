import express, {  Request, Response } from "express";
import "dotenv/config";
import Logger from "./shared/utils/logUtils";
import { connectDB } from "./config/db";
import configureRoutes from "./config/routes";
import { configureMiddleware } from "./shared/middleware/middleware";
import { adminSeeder } from "./shared/utils/seeder";
import { io, app, server } from "./shared/utils/socket";
const PORT = process.env.PORT || 8050;
app.use(express.static("public"));
app.use(express.json({ limit: "100mb" }));
configureMiddleware(app);
configureRoutes(app);

app.get("/", (_req: Request, res: Response) => {
  res.status(200).send("response from server");
});

const startServer = async () => {
  try {
    await connectDB();
    await adminSeeder();
    server.listen(PORT, () => {
      Logger.info(`Server running on ${PORT}`);
    });
  } catch (error) {
    Logger.error("Server startup error:", error);
    process.exit(1);
  }
};

const shutdown = async () => {
  Logger.info("🔻 Shutting down server...");
  server.close(() => {
    Logger.info("Server closed.");
    process.exit(0);
  });
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
startServer();

export { app, server, io };