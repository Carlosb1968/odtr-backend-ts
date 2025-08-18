import { Router } from "express";
import { adminRequired, authRequired } from "../middlewares/auth.js";
import { listUsersController } from "../controllers/adminController.js";
const router = Router();
router.use(authRequired, adminRequired);
router.get("/users", listUsersController);
export default router;
