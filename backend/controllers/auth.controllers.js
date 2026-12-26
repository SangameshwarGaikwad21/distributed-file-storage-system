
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

export {
    userRegister
};
