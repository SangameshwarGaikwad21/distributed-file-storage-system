import { Router } from "express";
import { userRegister } from "../controllers/auth.controllers.js";

const router = Router()

router.route("/register").post(userRegister)

export default router;