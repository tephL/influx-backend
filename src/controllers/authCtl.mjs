import jwt from 'jsonwebtoken';
import * as userServ from '../services/userServ.mjs';
import { matchedData } from 'express-validator';

export async function login(req, res){
    const { email, password } = matchedData(req);
    const user = await userServ.getUserByEmail(email);
    if(user.length == 0 || !user) return res.status(400).send({ message: "User does not exist" });
    return res.sendStatus(200);
}
