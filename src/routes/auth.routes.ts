import { Router } from 'express';
import * as authController from '../controllers/auth.controller';
import { validate } from '../middlewares/validate';
import { registerSchema, loginSchema } from '../models/auth.schema';

const router = Router();

export const authDocs: any = {
    '/api/auth/register': {},
    '/api/auth/login': {},
    '/api/auth/logout': {},
    '/api/auth/refresh': {}
};

// =========================================================================
// REGISTER USER
// =========================================================================
authDocs['/api/auth/register'].post = {
  summary: 'Register a new user',
  tags: ['Authentication'],
  requestBody: {
    required: true,
    content: {
      'application/json': {
        schema: {
          type: 'object',
          required: ['username', 'email', 'password'],
          properties: {
            username: { type: 'string', example: 'johndoe' },
            email: { type: 'string', example: 'john.doe@example.com' },
            password: { type: 'string', example: 'password123' }
          }
        }
      }
    }
  },
  responses: {
    201: { description: 'User registered successfully' },
    400: { description: 'Validation failure' }
  }
};

router.post('/register', validate(registerSchema), authController.register);

// =========================================================================
// LOGIN USER
// =========================================================================
authDocs['/api/auth/login'].post = {
  summary: 'Login a user',
  tags: ['Authentication'],
  requestBody: {
    required: true,
    content: {
      'application/json': {
        schema: {
          type: 'object',
          required: ['identifier', 'password'],
          properties: {
            identifier: { type: 'string', example: 'john.doe@example.com or johndoe' },
            password: { type: 'string', example: 'password123' }
          }
        }
      }
    }
  },
  responses: {
    200: { description: 'User logged in successfully' },
    400: { description: 'Validation failure' },
    401: { description: 'Invalid credentials' }
  }
};

router.post('/login', validate(loginSchema), authController.login);

// =========================================================================
// LOGOUT USER
// =========================================================================
authDocs['/api/auth/logout'].post = {
    summary: 'Logout a user',
    tags: ['Authentication'],
    security: [{ cookieAuth: [] }],
    responses: {
        200: { description: 'User logged out successfully' },
        400: { description: 'Validation failure' },
        401: { description: 'Invalid credentials' }
    }
};

router.post('/logout', authController.logout);

// =========================================================================
// REFRESH TOKEN
// =========================================================================
authDocs['/api/auth/refresh'].post = {
    summary: 'Renew application session access tokens using secure background cookies',
    tags: ['Authentication'],
    security: [{ cookieAuth: [] }],
    responses: {
        200: { description: 'Token keys rotated out successfully' },
        401: { description: 'Stale, corrupted, or missing refresh token credentials' }
    }
};

router.post('/refresh', authController.refresh);

export default router;