import { Request, Response, NextFunction } from 'express';
import { validationResult } from 'express-validator';
import propertyService from '../services/propertyService';

class PropertyController {
  /**
   * Add a new property
   * POST /properties
   */
  addProperty(req: Request, res: Response, next: NextFunction): void {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({
          success: false,
          errors: errors.array(),
        });
        return;
      }

      const { address, salePrice, description } = req.body;
      const property = propertyService.addProperty({
        address,
        salePrice,
        description,
      });

      res.status(201).json({
        success: true,
        data: property,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Search properties with optional suburb filter
   * GET /properties?suburb=SuburbName
   */
  searchProperties(req: Request, res: Response, next: NextFunction): void {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({
          success: false,
          errors: errors.array(),
        });
        return;
      }

      const { suburb } = req.query;
      const properties = propertyService.searchProperties(suburb ? (suburb as string) : null);

      res.json({
        success: true,
        count: properties.length,
        data: properties,
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new PropertyController();
