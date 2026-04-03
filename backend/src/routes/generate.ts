import { Router } from "express";
import { auth } from "../middlewares/auth";
import { generateLayout } from "../controllers/generate.controller";

const router = Router();

router.post("/", auth, generateLayout);

export default router;
