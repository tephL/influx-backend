import jwt from 'jsonwebtoken';
import * as userServ from '../services/userServ.mjs';
import { matchedData } from 'express-validator';
import { configDotenv } from 'dotenv';
configDotenv();

export async function login(req, res){
    const { email, password } = matchedData(req);
    const user = await userServ.getUserByEmail(email);

    if(user.length == 0 || !user) return res.status(400).send({ message: "User does not exist" });
    const token = jwt.sign(
        { 
            user_id: user[0].user_id, 
            role_id: user[0].role_id 
        }, 
        process.env.JWT_SECRET, 
        { 
            expiresIn: '1h' 
        }
    );

    res.cookie('token', token, {
        httpOnly: true, 
        secure: true, 
        maxAge: (60 * 60) * 60
    });
    return res.sendStatus(200);
}

export async function status(req, res){
    return res.sendStatus(200);
}
