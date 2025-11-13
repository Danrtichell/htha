import { body, query } from 'express-validator';

/**
 * Validation rules for adding a property
 */
export const validateAddProperty = [
  body('address')
    .trim()
    .notEmpty()
    .withMessage('Address is required')
    .isLength({ min: 5, max: 200 })
    .withMessage('Address must be between 5 and 200 characters'),

  body('salePrice')
    .notEmpty()
    .withMessage('Sale price is required')
    .isFloat({ min: 0 })
    .withMessage('Sale price must be a positive number'),

  body('description')
    .optional()
    .trim()
    .isLength({ max: 1000 })
    .withMessage('Description must not exceed 1000 characters'),
];

/**
 * Validation rules for searching properties
 */
export const validateSearchProperties = [
  query('suburb')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Suburb must be between 2 and 100 characters'),
];
