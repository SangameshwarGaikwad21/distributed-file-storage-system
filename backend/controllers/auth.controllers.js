import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import User from "../models/user.model.js";

const userRegister = async (req, res) => {
    try {
        // 1. Get user details
        const { username, email, password } = req.body;

        // 2. Validate required fields
        if (!username || !email || !password) {
            throw new ApiError(400, "All fields are required");
        }


        // 3. Check existing user
        const userExisted = await User.findOne({
            $or: [
                { username},
                { email}
            ]
        });

        if (userExisted) {
            throw new ApiError(
                409,
                "User already exists with this username or email"
            );
        }

        // 4. Create new user
        const user = await User.create({
            username,
            email,
            password
        });

        // 5. Get created user without password
        const createdUser = await User.findById(user._id);

        // 6. Return success response
        return res.status(201).json(
            new ApiResponse(
                201,
                createdUser,
                "User registered successfully"
            )
        );

    } catch (error) {

        // Handle custom API errors
        if (error instanceof ApiError) {
            return res.status(error.statusCode).json(
                new ApiResponse(
                    error.statusCode,
                    null,
                    error.message
                )
            );
        }

        // Handle MongoDB duplicate key errors
        if (error.code === 11000) {
            return res.status(409).json(
                new ApiResponse(
                    409,
                    null,
                    "Username or email already exists"
                )
            );
        }

        // Handle unexpected errors
        console.error("Registration Error:", error);

        return res.status(500).json(
            new ApiResponse(
                500,
                null,
                "Internal server error"
            )
        );
    }
};

const userLogin = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validate input
        if (!email || !password) {
            throw new ApiError(400, "Email and password are required");
        }

        // Find user and include password
        const user = await User.findOne({email: email}).select("+password");

        if (!user) {
            throw new ApiError(401, "Invalid email or password");
        }

        // Check account status
        if (!user.isActive) {
            throw new ApiError(403, "Your account is inactive");
        }

        // Verify password
        const isPasswordValid = await user.isPasswordCorrect(password);

        if (!isPasswordValid) {
            throw new ApiError(401, "Invalid email or password");
        }

        // Generate JWT
        const token = user.generateToken();

        // Remove password from response
        const loggedInUser = {
            _id: user._id,
            username: user.username,
            email: user.email,
            isActive: user.isActive,
            createdAt: user.createdAt
        };

        return res.status(200).json(
            new ApiResponse(
                200,
                {
                    user: loggedInUser,
                    token
                },
                "User logged in successfully"
            )
        );

    } catch (error) {
        if (error instanceof ApiError) {
            return res.status(error.statusCode).json(
                new ApiResponse(error.statusCode, null, error.message)
            );
        }

        console.error("Login Error:", error);

        return res.status(500).json(
            new ApiResponse(500, null, "Internal server error")
        );
    }
};

const getCurrentUser = async (req, res) => {
    try {
        const user = {
            _id: req.user._id,
            username: req.user.username,
            email: req.user.email,
            isActive: req.user.isActive,
            createdAt: req.user.createdAt
        };

        return res.status(200).json(
            new ApiResponse(
                200,
                user,
                "User profile fetched successfully"
            )
        );

    } catch (error) {
        console.error("Profile Error:", error);

        return res.status(500).json(
            new ApiResponse(
                500,
                null,
                "Unable to fetch user profile"
            )
        );
    }
};

const userLogout = async (req, res) => {
    try {
        return res.status(200).json(
            new ApiResponse(
                200,
                null,
                "User logged out successfully"
            )
        );

    } catch (error) {
        return res.status(500).json(
            new ApiResponse(
                500,
                null,
                "Logout failed"
            )
        );
    }
};


export {
    userRegister,
    userLogin,
    getCurrentUser,
    userLogout
};
