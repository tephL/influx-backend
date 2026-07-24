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

route.get('/status',
    authMid.isLoggedIn,
    authCtl.status
);

route.delete('/logout',
    authMid.isLoggedIn,
    (req, res) => {
        res.clearCookie('token', {
            httpOnly: true, 
            secure: true, 
        });
        return res.sendStatus(200);
    }
);

export default route;
