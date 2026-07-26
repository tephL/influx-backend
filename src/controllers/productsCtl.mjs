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

export async function getProducts(req, res){
    try{
        const { limit, page } = matchedData(req);
        const { user_id } = authMid.jwtDecoder(req.headers.cookie);
        if(!user_id) return res.sendStatus(401);
        const ps = await productsServ.getProducts({ limit: limit + 1, page, user_id });
        const isLast = ps.length <= limit;
        return res.status(200).json({ 
            lastPage: isLast,
            products: ps.slice(0, limit)
        });
    } catch(err){
        console.log(e);
        return res.sendStatus(500);
    }
}

export async function updateProduct(req, res){
    try{
        const { product_id, ...updates } = matchedData(req);
        console.log(updates);
        if(Object.keys(updates).length == 0) return res.sendStatus(204);
        const { user_id } = authMid.jwtDecoder(req.headers.cookie);
        if(!user_id) return res.sendStatus(401);
        const p = await productsServ.updateProduct({ product_id, user_id, ...updates });
        return res.sendStatus(201);
    } catch(err){
        console.log(err);
        return res.sendStatus(500);
    }
}

export async function archiveProduct(req, res){
    try{
        const { product_id } = matchedData(req);
        const { user_id } = authMid.jwtDecoder(req.headers.cookie);
        if(!user_id) return res.sendStatus(401);
        const ps = await productsServ.archiveProduct({ user_id, product_id });
        return res.sendStatus(204);
    } catch(err){
        console.log(e);
        return res.sendStatus(500);
    }
}
