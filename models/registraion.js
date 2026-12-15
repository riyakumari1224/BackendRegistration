import mongoose from "mongoose";

const registrationSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },

    password: {
        type: String,
        required: true
    }
});

const Registration = mongoose.model("Registration", registrationSchema);

function escapeRegex(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * Normalizes an email string by trimming whitespace and lowercasing.
 * @param {unknown} email
 * @returns {string}
 */
export function normalizeEmail(email) {
    return typeof email === "string" ? email.trim().toLowerCase() : "";
}

/**
 * Finds a registered user by email, falling back to a case-insensitive exact match
 * for records created before email lowercasing was enforced.
 * @param {unknown} email
 * @returns {Promise<import("mongoose").Document | null>}
 */
export async function findUserByEmail(email) {
    const normalized = normalizeEmail(email);
    if (!normalized) {
        return null;
    }

    const exactMatch = await Registration.findOne({ email: normalized });
    if (exactMatch) {
        return exactMatch;
    }

    return Registration.findOne({
        email: new RegExp(`^${escapeRegex(normalized)}$`, "i")
    });
}

export default Registration;