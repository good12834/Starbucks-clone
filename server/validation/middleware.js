import { ValidationError } from '../utils/errors.js';
import logger from '../utils/logger.js';

export const validate = (schema) => {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const errors = result.error.issues.map((issue) => ({
        field: issue.path.join('.'),
        message: issue.message,
      }));
      logger.warn('Validation failed', { errors, body: req.body });
      return next(new ValidationError('Validation failed', errors));
    }
    req.body = result.data;
    next();
  };
};

export const validateQuery = (schema) => {
  return (req, res, next) => {
    const result = schema.safeParse(req.query);
    if (!result.success) {
      const errors = result.error.issues.map((issue) => ({
        field: issue.path.join('.'),
        message: issue.message,
      }));
      return next(new ValidationError('Query validation failed', errors));
    }
    req.query = result.data;
    next();
  };
  
};



