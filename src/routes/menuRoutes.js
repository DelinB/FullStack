import express from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { getMenus } from "../controllers/menuController.js";

const router = express.Router();

router.get(
  "/:tenantId",
  authMiddleware,
  getMenus
);

export default router;
