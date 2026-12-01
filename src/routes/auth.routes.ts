import { Router } from "express";
import rateLimit from "express-rate-limit";
import { authController } from "../controllers/auth.controller.js";
import { validate } from "../middlewares/validate.js";
import { credentialsSchema } from "../schemas/auth.schema.js";
const authLimiter = rateLimit({
windowMs: 15 * 60 * 1000,
limit: 20,
standardHeaders: "draft-8",
legacyHeaders: false,
message: { error: { message: "Demasiadas tentativas. Tenta mais tarde." } 
},
});
export const authRouter = Router();
authRouter.use(authLimiter);
authRouter.post("/register", validate(credentialsSchema), 
authController.register);
authRouter.post("/login", validate(credentialsSchema), authController.login);