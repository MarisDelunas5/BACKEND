import * as UserModel from "../models/UserModels.js";

// REGISTER USER
export const register = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await UserModel.createUser(email, password);
        res.status(201).json({
            success: true,
            message: "User registered successfully",
            user
        });
    } catch (err) {
        console.error(err);
        res.status(400).json({
            success: false,
            message: err.message || "Registration failed"
        });
    }
};


// LOGIN USER
export const login = async (req, res) => {
    const { email, password } = req.body;

    try {
        const token = await UserModel.login(email, password);

        res.status(200).json({
            success: true,
            message: "Login successful",
            token
        });
        
    } catch (err) {
        console.error(err);
        res.status(401).json({
            success: false,
            message: err.message || "Login failed"
        });
    }
};
