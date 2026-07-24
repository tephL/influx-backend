import { Router } from "express";
import * as userMid from "../middlewares/usersMid.mjs";
import * as authMid from "../middlewares/authMid.mjs";
import * as helperMid from "../middlewares/helpersMid.mjs";
import * as userCtl from "../controllers/usersCtl.mjs";

const router = Router();
router.use(authMid.isLoggedIn);
router.use(authMid.isAdmin);

router.post('/', 
    userMid.validateNewUser,
    helperMid.catchValidationErr, 
    userCtl.createUser
);

router.get('/',
    helperMid.paginationHelper,
    helperMid.catchValidationErr,
    userCtl.getUsers
);

router.patch('/:user_id', 
    helperMid.isParamInt('user_id'), 
    helperMid.catchValidationErr, 
    userMid.validateUpdateUser,
    helperMid.catchValidationErr, 
    userCtl.updateUser
);

router.delete('/:user_id',
    helperMid.isParamInt('user_id'),
    helperMid.catchValidationErr,
    userCtl.archiveUser
);

export default router;
