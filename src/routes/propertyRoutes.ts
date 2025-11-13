import express from 'express';
import propertyController from '../controllers/propertyController';
import { validateAddProperty, validateSearchProperties } from '../middleware/validation';

const router = express.Router();

// POST /properties - Add a new property
router.post('/', validateAddProperty, propertyController.addProperty);

// GET /properties - Search properties with optional suburb filter
router.get('/', validateSearchProperties, propertyController.searchProperties);

export default router;
