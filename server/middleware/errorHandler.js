import {
  ValidationError,
  AuthenticationError,
  AuthorizationError,
  NotFoundError,
  ConflictError,
} from '../utils/errors.js';
import logger from '../utils/logger.js';

const handleValidationError = (err, res, req) => {
  const errors = err.errors || [{ message: err.message }];
  res.status(400).json({
    error: 'Validation Error',
    details: errors,
    requestId: req.requestId,
  });
};

const handleAuthenticationError = (err, res, req) => {
  res.status(401).json({
    error: 'Authentication Error',
    message: err.message,
    requestId: req.requestId,
  });
};

const handleAuthorizationError = (err, res, req) => {
  res.status(403).json({
    error: 'Authorization Error',
    message: err.message,
    requestId: req.requestId,
  });
};

const handleNotFoundError = (err, res, req) => {
  res.status(404).json({
    error: 'Not Found',
    message: err.message,
    requestId: req.requestId,
  });
};

const handleConflictError = (err, res, req) => {
  res.status(409).json({
    error: 'Conflict Error',
    message: err.message,
    requestId: req.requestId,
  });
};

const handleDatabaseError = (err, res, req) => {
  logger.error('Database Error:', err);
  res.status(500).json({
    error: 'Database Error',
    message: 'An internal database error occurred',
    requestId: req.requestId,
  });
};

export const errorHandler = (err, req, res) => {
  logger.error(`${err.name}: ${err.message}`, {
    stack: err.stack,
    url: req.url,
    method: req.method,
    ip: req.ip,
    userId: req.user?.id,
  });

  if (err.message?.startsWith('CORS:')) {
    return res.status(403).json({ error: err.message, requestId: req.requestId });
  }
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON body', requestId: req.requestId });
  }
  if (err.type === 'entity.too.large') {
    return res.status(413).json({ error: 'Request body too large', requestId: req.requestId });
  }

  if (err.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({
      error: 'Duplicate entry',
      message: 'Resource already exists',
      requestId: req.requestId,
    });
  }
  if (err.code === 'ER_NO_REFERENCED_ROW_2') {
    return res.status(400).json({
      error: 'Invalid reference',
      message: 'Referenced resource does not exist',
      requestId: req.requestId,
    });
  }

  if (err instanceof ValidationError) {
    return handleValidationError(err, res, req);
  }
  if (err instanceof AuthenticationError) {
    return handleAuthenticationError(err, res, req);
  }
  if (err instanceof AuthorizationError) {
    return handleAuthorizationError(err, res, req);
  }
  if (err instanceof NotFoundError) {
    return handleNotFoundError(err, res, req);
  }
  if (err instanceof ConflictError) {
    return handleConflictError(err, res, req);
  }

  if (err.isOperational) {
    const isProd = process.env.NODE_ENV === 'production';
    return res.status(err.statusCode || 500).json({
      error: err.name,
      message: isProd ? err.name : err.message,
      ...(!isProd && { stack: err.stack }),
      requestId: req.requestId,
    });
  }

  handleDatabaseError(err, res, req);
};
