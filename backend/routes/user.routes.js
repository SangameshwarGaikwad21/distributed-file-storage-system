import { Router } from "express";
import {userRegister } from "../controllers/auth.controllers.js";
import verifyJWT from "../middlewares/auth.middlewares.js";

const router = Router()

router.route("/register").post(userRegister);


export default router;