import { Router } from 'express';
import * as userController from '../controllers/user.controller';
import { protect } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate';
import { updateUserSchema } from '../models/user.schema';

const router = Router();

// Global Protection Guard: Locks down all routes inside this file
router.use(protect);

export const userDocs: any = {
  '/api/users': {},
  '/api/users/{id}': {}
};

// =========================================================================
// GET USER LIST
// =========================================================================
userDocs['/api/users'].get = {
  summary: 'Retrieve a list of all registered users',
  tags: ['Users'],
  security: [{ cookieAuth: [] }],
  responses: {
    200: { description: 'Successfully fetched records' }
  }
};

router.get('/', userController.getAll);

// =========================================================================
// GET SINGLE USER
// =========================================================================
userDocs['/api/users/{id}'].get = {
  summary: 'Fetch a single specific user record',
  tags: ['Users'],
  security: [{ cookieAuth: [] }],
  parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
  responses: {
    200: { description: 'User found' },
    404: { description: 'User not found' }
  }
};

router.get('/:id', userController.getById);

// =========================================================================
// UPDATE USER
// =========================================================================
userDocs['/api/users/{id}'].put = {
  summary: 'Partially update an existing user record',
  tags: ['Users'],
  security: [{ cookieAuth: [] }],
  parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
  requestBody: {
    content: {
      'application/json': {
        schema: {
          type: 'object',
          properties: {
            username: { type: 'string', example: 'Altered Name' },
            email: { type: 'string', format: 'email', example: 'example@example.com' }
          }
        }
      }
    }
  },
  responses: {
    200: { description: 'User updated' }
  }
};

router.put('/:id', validate(updateUserSchema), userController.update);

// =========================================================================
// REMOVE USER
// =========================================================================
userDocs['/api/users/{id}'].delete = {
  summary: 'Delete a user from the system',
  tags: ['Users'],
  security: [{ cookieAuth: [] }],
  parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
  responses: {
    204: { description: 'User deleted' }
  }
};

router.delete('/:id', userController.remove);

export default router;