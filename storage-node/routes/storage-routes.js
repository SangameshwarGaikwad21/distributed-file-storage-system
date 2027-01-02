import { Router } from "express";
import upload from "../config/multer.js";
import { uploadFile } from "../controllers/storage.controller.js";

const router = Router();

router.post("/files",upload.single("file"),uploadFile);

export default router;