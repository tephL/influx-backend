import { Router } from "express";
import * as productsMid from '../middlewares/productsMid.mjs';
import * as helpersMid from '../middlewares/helpersMid.mjs';
import * as authMid from '../middlewares/authMid.mjs';
import * as productsCtl from '../controllers/productsCtl.mjs';

const router = Router();
router.use(authMid.isLoggedIn);

router.post('/', 
    productsMid.validateNewProduct, 
    helpersMid.catchValidationErr,
    productsCtl.createProduct
);

router.get('/',
    helpersMid.paginationHelper,
    helpersMid.catchValidationErr,
    productsCtl.getProducts
);

router.patch('/:product_id',
    helpersMid.isParamInt('product_id'),
    helpersMid.catchValidationErr,
    productsMid.validateUpdateProduct,
    helpersMid.catchValidationErr,
    productsCtl.updateProduct
);

router.delete('/:product_id',
    helpersMid.isParamInt('product_id'),
    helpersMid.catchValidationErr,
    productsCtl.archiveProduct
);

export default router;
