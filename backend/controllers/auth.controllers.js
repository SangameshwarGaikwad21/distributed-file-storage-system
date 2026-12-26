import {ApiError} from "../utils/ApiError.js"
import {ApiResponse} from "../utils/ApiResponse.js"
import User from "../models/user.model.js"

const userRegister = async(req,res)=>{
    try {
        const {username,email,password} =req.body

        if(!username || !email || !password){
            throw new ApiError(400,"All Fields are required")
        }

        const userExisted = await User.findOne({
            $or:[{username},{email}]
        })

        if(userExisted){
            throw new ApiError(401,"User existed with email and username")
        }

        const user = await User.create({
            username,
            email,
            password
        })

        const createdUser = await User.findById(user._id)

         return res.status(201).json(
            new ApiResponse(
                201,
                createdUser,
                "User registered successfully"
            )
        );

    } 
    catch (error) {
        return res.status(500).json(
            "User is not registred"
        )
    }
}

export {
    userRegister
}