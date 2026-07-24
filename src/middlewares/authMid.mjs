import { body } from "express-validator"

export const validateLogin = [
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
