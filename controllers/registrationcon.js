import Registration, { findUserByEmail, normalizeEmail } from "../models/registraion.js";
import bcrypt from "bcrypt";

// Register User
export const registerUser = async (req, res) => {
    try {
        const { name, email, password, confirmPassword } = req.body || {};
        const trimmedName = typeof name === "string" ? name.trim() : "";
        const normalizedEmail = normalizeEmail(email);

        // Check all fields
        if (!trimmedName || !normalizedEmail || typeof password !== "string" || !password || typeof confirmPassword !== "string" || !confirmPassword) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (password.length < 6) {
            return res.status(400).json({
                message: "Password must be at least 6 characters long"
            });
        }

        // Check password
        if (password !== confirmPassword) {
            return res.status(400).json({
                message: "Password does not match"
            });
        }

        // Check existing email
        const existingUser = await findUserByEmail(normalizedEmail);

        if (existingUser) {
            return res.status(400).json({
                message: "Email already exists"
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const newUser = await Registration.create({
            name: trimmedName,
            email: normalizedEmail,
            password: hashedPassword
        });

        res.status(201).json({
            message: "Registration successful",
            user: {
                name: newUser.name,
                email: newUser.email
            }
        });

    } catch (error) {
        if (error?.code === 11000) {
            return res.status(400).json({
                message: "Email already exists"
            });
        }

        res.status(500).json({
            message: error.message
        });
    }
};