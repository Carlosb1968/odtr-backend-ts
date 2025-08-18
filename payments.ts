import { Router } from "express";
import { z } from "zod";
import { validate } from "../middlewares/validate.js";
import { checkoutController } from "../controllers/paymentsController.js";
import { authRequired } from "../middlewares/auth.js";
const router = Router();
router.use(authRequired);
router.post("/checkout", validate(z.object({ body: z.object({ amountCents: z.number().int().positive(), currency: z.string().default("USD") }) })), checkoutController);
export default router;
