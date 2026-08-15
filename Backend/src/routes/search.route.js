import express from 'express';
import {validateSearch} from '../validator/search.validator.js';
import {searchProducts} from '../controllers/search.controller.js';

 
const router = express.Router();

/**
 * @route GET /api/product/search
 * @desc Search for products based on a query
 * @access Public
 * @query q - The search query string
 */
router.get('/search', validateSearch, searchProducts);

export default router;