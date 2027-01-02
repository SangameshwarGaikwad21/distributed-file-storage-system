import { Router } from "express";
import upload from "../config/multer.js";

const router = Router();

router.post(
    "/files",
    upload.single("file"),
    (req, res) => {
        return res.status(200).json({
            success: true,
            message: "File uploaded successfully",
            file: req.file
        });
    }
);

export default router;