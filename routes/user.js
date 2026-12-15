import express from "express";

import {
    registerUser
} from "../controllers/registrationcon.js";

import {
    loginUser
} from "../controllers/logincon.js";

const router = express.Router();

router.get("/", (req, res) => {
    res.status(200).json({
        message: "Auth API is running",
        endpoints: {
            register: "POST /api/auth/register",
            login: "POST /api/auth/login"
        }
    });
});

router.post("/register", registerUser);

router.post("/login", loginUser);

export default router;