import express from "express";
import globalRouter from "./modules/globalRouter/globalRouter"

export const buildServer = () => {
  const app = express();
  app.use(express.json());

  app.use("/", globalRouter)

  return app;
};
