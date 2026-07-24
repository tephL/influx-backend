import { Router } from "express";
import * as authMid from '../middlewares/authMid.mjs';
import * as helperMid from '../middlewares/helpersMid.mjs';
import * as authCtl from '../controllers/authCtl.mjs';

const route = Router();

route.post('/login',
    authMid.validateLogin,
    helperMid.catchValidationErr, 
    authCtl.login
);

export default route;
