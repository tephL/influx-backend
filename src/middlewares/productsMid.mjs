import { body } from "express-validator";

export const validateNewProduct = [
    body('name')
        .notEmpty()
        .withMessage("Name must be provided")
        .isLength({ min: 8, max: 60 })
        .withMessage("Name must be atleast 8 characters and at most 60 characters"),
    body('price')
        .notEmpty()
        .withMessage("Price must be provided")
        .isFloat()
        .withMessage("Price must be an float value")
]

export const validateUpdateProduct = [
    body('name')
        .optional()
        .notEmpty()
        .withMessage("Name must be provided")
        .isLength({ min: 8, max: 60 })
        .withMessage("Name must be atleast 8 characters and at most 60 characters"),
    body('price')
        .optional()
        .notEmpty()
        .withMessage("Price must be provided")
        .isFloat()
        .withMessage("Price must be an float value")
]
