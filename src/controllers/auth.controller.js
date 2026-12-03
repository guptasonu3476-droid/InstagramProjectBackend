import authModel from "../models/auth.model.js";
import { generateToken, verifyToken } from "../utils/auth.utils.js";


// -----   /api/register   (user can register)
export const register = async (req, res) => {
    const {username, email, password} = req.body;

    const user = await authModel.findOne({
        $or: [
            {username: username.toLowerCase()},
            {email: email.toLowerCase()},
    ]});

    if(user) {
        return res.status(400).json({
            message: "username or email already Exists"
        });
    };

    const newUser = await authModel.create({
        username: username.toLowerCase(),
        email: email.toLowerCase(),
        password: password
    });

    const token = generateToken({id: newUser._id, username: newUser.username});

    res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge : 3600000 // 1hr in ms
    });

    return res.status(201).json({
        message: "User register successfully",
        user: {
            id: newUser._id,
            username: newUser.username,
            email: newUser.email
        }
    });
};


// -----   /api/login   (user can login to our account)
export const login = async (req, res) => {
    const {username, email, password} = req.body;

    if((!username && !email) || (!password)) {
        return res.status(400).json({
            message: "username or email and password is required"
        })
    };

    const user = await authModel.findOne({
        $or: [
            {username: username?.toLowerCase()},
            {email: email?.toLowerCase()}
        ]
    });

    if(!user) {
        return res.status(400).json({
            message: "Invalid Credentials"
        });
    };

    const isPasswordValid = await user.comparePassword(password)

    if(!isPasswordValid) {
        return res.status(400).json({
            message: "Invalid Credentials"
        });
    };

    const token = generateToken({id: user._id, username: user.username});

    res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 3600000
    })

    return res.status(200).json({
        message: "User login successfully", 
        user: {
            id: user._id,
            email: user.email,
            username: user.username,
        }
    });
};