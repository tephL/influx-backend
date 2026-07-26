import { matchedData } from "express-validator";
import * as productsServ from '../services/productsServ.mjs';
import * as authMid from '../middlewares/authMid.mjs';

export async function createProduct(req, res){
    try{ 
        const { name, price } = matchedData(req);
        const { user_id } = authMid.jwtDecoder(req.headers.cookie);
        if(!user_id) return res.sendStatus(401);
        const p = await productsServ.createProduct({ user_id, name, price });
        return res.sendStatus(201);
    } catch(e){
        console.log(e);
        return res.sendStatus(500);
    }
}
