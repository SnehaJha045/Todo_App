
import User from "../models/userModel.js";
import List from "../models/listModel.js";
import bcrypt from "bcrypt";

const isProduction = process.env.NODE_ENV === "production";


export const registerUser = async (req, res) => {
    try {
        const { name, phone, email, password } = req.body;

        // Check required fields
        if (!name || !phone || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        // Normalize values
        const normalizedEmail = email.trim().toLowerCase();
        const normalizedPhone = phone.trim();

        // Validate phone number
        const phoneRegex = /^(98|97)\d{8}$/;

        if (!phoneRegex.test(normalizedPhone)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid 10-digit phone number"
            });
        }

        // Check if email already exists
        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Email already registered"
            });
        }

        // Check if phone already exists
        const existingPhone = await User.findOne({
            phone: normalizedPhone
        });

        if (existingPhone) {
            return res.status(409).json({
                success: false,
                message: "Phone number already registered"
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const user = await User.create({
            name: name.trim(),
            phone: normalizedPhone,
            email: normalizedEmail,
            password: hashedPassword
        });

        // Starter lists are created once, only for newly registered users.
        await List.insertMany([
            { name: "Study", userId: user._id },
            { name: "Exercise", userId: user._id }
        ]);

        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            user: {
                _id: user._id,
                name: user.name,
                phone: user.phone,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Registration error:", error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// GET: Get all users
export const getUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password");

        res.status(200).json({
            success: true,
            users
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// GET: Get single user by ID
export const getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            user
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// PUT: Update user

export const updateUser = async (req, res) => {
    try {
        const { name, phone, email, password } = req.body;

        const updateData = {};

        if (name !== undefined) {
            updateData.name = name.trim();
        }

        if (phone !== undefined) {
            const normalizedPhone = phone.trim();

            if (!/^(98|97)\d{8}$/.test(normalizedPhone)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid phone number"
                });
            }

            const existingPhone = await User.findOne({
                phone: normalizedPhone,
                _id: { $ne: req.params.id }
            });

            if (existingPhone) {
                return res.status(409).json({
                    success: false,
                    message: "Phone number already registered"
                });
            }

            updateData.phone = normalizedPhone;
        }

        if (email !== undefined) {
            updateData.email = email.trim().toLowerCase();
        }

        if (password) {
            updateData.password = await bcrypt.hash(password, 10);
        }

        const user = await User.findByIdAndUpdate(
            req.params.id,
            updateData,
            {
                new: true,
                runValidators: true
            }
        ).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "User updated successfully",
            user
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// DELETE: Delete user
export const deleteUser = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "User deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// POST: Login user and create session
export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // Generate a new session ID
        await new Promise((resolve, reject) => {
            req.session.regenerate((error) => {
                if (error) reject(error);
                else resolve();
            });
        });

        // Store logged-in user's ID in session
        req.session.userId = user._id.toString();

        // Save session
        await new Promise((resolve, reject) => {
            req.session.save((error) => {
                if (error) reject(error);
                else resolve();
            });
        });

        res.status(200).json({
           success: true,
           message: "Login successful",
            user: {
                 _id: user._id,
                  name: user.name,
                  phone: user.phone,
                  email: user.email
             }
        });
    } catch (error) {
        console.error("Login error:", error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// GET: Get currently logged-in user
export const getCurrentUser = async (req, res) => {
    try {

        // Get user ID from the session middleware
        const user = await User.findById(req.userId).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        res.status(200).json({
            success: true,
            user
        });

    } catch (error) {

        console.error("Get current user error:", error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// POST: Logout user
export const logoutUser = async (req, res) => {
    try {
        req.session.destroy((error) => {

            if (error) {
                return res.status(500).json({
                    success: false,
                    message: "Logout failed"
                });
            }

            res.clearCookie("connect.sid", {
               httpOnly: true,
               secure: isProduction,
               sameSite: isProduction ? "none" : "lax",
               path: "/"
            });

            res.status(200).json({
                success: true,
                message: "Logout successful"
            });
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

