import { validationResult, param, query } from "express-validator";

export function catchValidationErr(req, res, next){
    const result = validationResult(req);
    if(!result.isEmpty()) return res.status(400).json(result.array());
    next();
}

export const paginationHelper = [
    query('page')
        .isInt({ min: 1 })
        .withMessage("Page must be an integer"), 
    query('limit')
        .isInt({ min: 1 })
        .withMessage("Limit must be an integer")
]

export const isParamInt = (x) => param(x).isInt().withMessage(`${x} must be an integer`);
