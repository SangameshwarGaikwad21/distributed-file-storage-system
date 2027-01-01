import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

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

export const userLogin = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validate input
        if (!email || !password) {
            throw new ApiError(400, "Email and password are required");
        }

        // Find user by email
        const user = await User.findByEmail(email.trim().toLowerCase());

        if (!user) {
            throw new ApiError(401, "Invalid email or password");
        }

        // Compare password
        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordValid) {
            throw new ApiError(401, "Invalid email or password");
        }

        // Generate JWT
        const accessToken = jwt.sign(
            {
                id: user.id,
                email: user.email,
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d",
            }
        );

        // Set HTTP-only cookie
        res.cookie("accessToken", accessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 24 * 60 * 60 * 1000,
        });

        return res.status(200).json(
            new ApiResponse(
                200,
                {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                },
                "Login successful"
            )
        );

    } catch (error) {
        console.error("Login error:", error.message);

        if (error instanceof ApiError) {
            return res.status(error.statusCode).json({
                success: false,
                message: error.message,
            });
        }

        return res.status(500).json({
            success: false,
            message: "Internal server error",
        });
    }
};

export const userLogout = async (req, res) => {
    try {
        // Clear the access token cookie
        res.clearCookie("accessToken", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
        });
    
        return res.status(200).json({
            success: true,
            message: "Logout successful"
        });
    } 
    catch (error) {
      throw new ApiError(500, "Internal server error");  
    }
}

export const getCurrentUser = async (req, res) => {
    try {
        const user = req.user;
        return res.status(200).json({
            success: true,
            data: user
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}

export const updateUserProfile = async (req, res) => {
    try {
        const userId = req.user.id;
        console.log("userId:-",userId)
        const {name,email,password} = req.body;

        if (!name) {
            throw new ApiError(400, "At least one field (email, password, name) is required to update");
        }

        const updatedUser = await User.updateUserById(userId, name, email, password);

        return res.status(200).json({
            success: true,
            data: updatedUser
        });

    } 
    catch (error) {
        throw new ApiError(500, "Internal server error",error?.message);    
    }
}