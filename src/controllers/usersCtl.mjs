import { matchedData } from "express-validator";
import * as userServ from '../services/userServ.mjs';

export async function createUser(req, res ){
    try{
        const { email, password } = matchedData(req);
        const user = await userServ.createUser({ email, password });
        console.log(user);
        return res.sendStatus(201);
    } catch(e){
        if(e?.code == 23505) return res.status(400).json({ message: "Email already in use" });
        return res.sendStatus(500);
    }
}

export async function getUsers(req, res){
    try{
        const { page, limit } = matchedData(req);
        const users = await userServ.getUsers({ page, limit });
        if(users.length < 1) return res.sendStatus(204);

        const isLastPage = users.length <= limit;
        return res.status(200).json({
            users: users.slice(0, limit),
            lastPage: isLastPage
        })
    } catch(err){
        return res.sendStatus(500);
    }
}

export async function updateUser(req, res){
    try{
        const { user_id, ...rest } = matchedData(req);
        if(Object.keys(rest).length == 0) return res.sendStatus(204);
        const update = await userServ.updateUser({ user_id, ...rest });
        return res.sendStatus(200);
    } catch(e){
        if(e?.code == 23505) return res.status(400).json({ message: "Email already in use" });
        return res.sendStatus(500);
    }
}

export async function archiveUser(req, res){
    const { user_id } = matchedData(req);
    const user = await userServ.archiveUser({ user_id });
    return res.sendStatus(204);
}
