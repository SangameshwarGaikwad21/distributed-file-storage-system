import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import User from "../models/user.model.js";
import bcrypt from "bcrypt";

export const userRegister= async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Validate input
        if (!name || !email || !password) {
            throw new ApiError(400, "All fields are required");
        }

        // Check existing user
        const existingUser = await User.findByEmail(email);

        if (existingUser) {
            throw new ApiError(409, "User already exists");
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const newUser = await User.create(
            name,
            email,
            hashedPassword
        );

        return res.status(201).json(
            new ApiResponse(
                201,
                newUser,
                "User registered successfully"
            )
        );

    } catch (error) {
        console.error("Register error:", error.message);

        const statusCode = error.statusCode || 500;

        return res.status(statusCode).json({
            success: false,
            message: error.message || "Internal server error",
        });
    }
};