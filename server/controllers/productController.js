import { Product } from '../models/index.js';
import { NotFoundError } from '../utils/errors.js';

// Product Controller - handles product-related business logic
class ProductController {
  static async getProducts(req, res, next) {
    try {
      const { category, search } = req.query;
      const products = await Product.findAll({ category, search });
      res.json(products);
    } catch (error) {
      next(error);
    }
  }

  static async getProductById(req, res, next) {
    try {
      const product = await Product.findById(req.params.id);
      if (!product) {
        throw new NotFoundError('Product');
      }
      res.json(product);
    } catch (error) {
      next(error);
    }
  }

  static async getCategories(req, res, next) {
    try {
      const categories = await Product.getCategories();
      res.json(categories);
    } catch (error) {
      next(error);
    }
  }
}

export { ProductController };
