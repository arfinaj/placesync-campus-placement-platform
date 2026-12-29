
import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

import {
  getTPODashboard,
  getRecruiters
} from "../controllers/tpoController.js";

const router = express.Router();

router.get(
  "/dashboard",
  authMiddleware,
  roleMiddleware("TPO"),
  getTPODashboard
);

router.get(
  "/recruiters",
  authMiddleware,
  roleMiddleware("TPO"),
  getRecruiters
);

export default router;
