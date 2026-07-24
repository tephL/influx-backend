import { body, param } from "express-validator";

export const validateNewUser = [
    body('email')
        .notEmpty()
        .withMessage("Email must be provided")
        .isEmail()
        .withMessage("Email must be valid"), 
    body('password')
        .notEmpty()
        .withMessage("Password must be provided")
        .isLength({ min: 8 })
        .withMessage("Password must be atleast 8 characters")
]

export const validateUpdateUser = [
    body('email')
        .optional()
        .notEmpty()
        .withMessage("Email must be provided")
        .isEmail()
        .withMessage("Email must be valid"), 
    body('password')
        .optional()
        .notEmpty()
        .withMessage("Password must be provided")
        .isLength({ min: 8 })
        .withMessage("Password must be atleast 8 characters")
]
