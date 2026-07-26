import { body } from "express-validator"
import jwt from 'jsonwebtoken';
import { configDotenv } from "dotenv";
configDotenv();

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

export function isLoggedIn(req, res, next){
    const rawCookie = req.headers.cookie;
    const token = String(rawCookie).split("=")[1];
    if(!token) return res.sendStatus(401);

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if(err) return res.sendStatus(403);
    });

    next();
}

export function isAdmin(req, res, next){
    const rawCookie = req.headers.cookie;
    const token = String(rawCookie).split("=")[1];
    if(!token) return res.sendStatus(401);

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if(err) return res.sendStatus(403);
        if(decoded.role_id !== 8) return res.sendStatus(401);
        next();
    });
}

export function jwtDecoder(rawCookie){
    const token = String(rawCookie).split("=")[1];
    let data;
    if(!token) return null;
    
    jwt.verify(token, process.env.JWT_SECRET, 
        (err, decoded) => {
            if(err) return null;
            data = decoded;
        }
    );
    return data;
}
