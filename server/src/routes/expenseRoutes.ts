import { Router } from "express";
import { getAdjustments } from "../controllers/expenseController";

const router = Router();

router.get("/", getAdjustments);

export default router;
