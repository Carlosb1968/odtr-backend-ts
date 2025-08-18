import { Router } from "express";
import { z } from "zod";
import { validate } from "../middlewares/validate.js";
import { estimateController } from "../controllers/quotesController.js";
const router = Router();
const estimateSchema = z.object({ body: z.object({ volumeYards: z.number().positive(), distanceMiles: z.number().nonnegative(), rush: z.boolean().optional() }) });
router.post("/estimate", validate(estimateSchema), estimateController);
export default router;
