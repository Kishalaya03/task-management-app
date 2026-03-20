import { Router } from "express";
import * as authController from "../controllers/auth.controller";
import { authenticate } from "../middleware/authenticate";
import { validate } from "../middleware/validate";
import { authLimiter } from "../middleware/rateLimiter";
import {
  registerValidators,
  loginValidators,
  refreshValidators,
} from "./validators/auth.validators";

const router = Router();

router.use(authLimiter);

router.post("/register", registerValidators, validate, authController.register);
router.post("/login", loginValidators, validate, authController.login);
router.post("/refresh", refreshValidators, validate, authController.refresh);
router.post("/logout", authController.logout);

router.get("/me", authenticate, authController.getMe);
router.post("/logout-all", authenticate, authController.logoutAll);

export default router;
