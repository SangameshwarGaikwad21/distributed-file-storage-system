import { Router } from "express";
import { getCurrentUser, userLogin, userLogout, userRegister } from "../controllers/auth.controllers.js";
import verifyJWT from "../middlewares/auth.middlewares.js";

const router = Router()

router.route("/register").post(userRegister);
router.route("/login").post(userLogin);
router.route("/me").get(verifyJWT, getCurrentUser);
router.route("/logout").post(verifyJWT, userLogout);

export default router;