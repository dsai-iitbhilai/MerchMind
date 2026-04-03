import { Router } from "express";
import {
  createProject,
  getMyProjects,
  updateProjectCanvas,
  getProjectById,
} from "../controllers/project.controller";
import { auth } from "../middlewares/auth";

const router = Router();

router.post("/", auth, createProject);
router.get("/", auth, getMyProjects);
router.get("/:id", auth, getProjectById);
router.put("/:id/canvas", auth, updateProjectCanvas);

export default router;
