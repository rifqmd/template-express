import express, { Request, Response } from "express";
import { UserController } from "../controller/user-controller";

export const publicRouter = express.Router();
publicRouter.get("/api", (req: Request, res: Response) => {
  res.send("Express + TypeScript Server");
});
publicRouter.post("/api/users", UserController.register);
