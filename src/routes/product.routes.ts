import { Router } from 'express';
import * as productController from '../controllers/product.controller';
import { protect } from '../middlewares/auth.middleware';
import { validate } from '../middlewares/validate';
import { createProductSchema, updateProductSchema } from '../models/product.schema';

const router = Router();
router.use(protect);

export const productDocs: any = {
  '/api/products': {},
  '/api/products/{id}': {}
};

// =========================================================================
// CREATE PRODUCT
// =========================================================================
productDocs['/api/products'].post = {
  summary: 'Create a new inventory product',
  tags: ['Products'],
  security: [{ cookieAuth: [] }],
  requestBody: {
    required: true,
    content: {
      'application/json': {
        schema: {
          type: 'object',
          required: ['name'],
          properties: {
            name: { type: 'string', example: 'Mechanical Keyboard' },
            count: { type: 'integer', default: 0, example: 25 },
            description: { type: 'string', example: 'A high-quality mechanical keyboard with customizable RGB lighting.' },
            price: { type: 'number', default: 0.0, example: 89.99 }
          }
        }
      }
    }
  },
  responses: {
    201: { description: 'Product created successfully' },
    400: { description: 'Validation failure' }
  }
};

router.post('/', validate(createProductSchema), productController.create);

// =========================================================================
// GET PRODUCT LIST
// =========================================================================
productDocs['/api/products'].get = {
  summary: 'Retrieve your complete product inventory array',
  tags: ['Products'],
  security: [{ cookieAuth: [] }],
  responses: {
    200: { description: 'Successfully fetched records' }
  }
};

router.get('/', productController.getProductList);

// =========================================================================
// GET SINGLE PRODUCT
// =========================================================================
productDocs['/api/products/{id}'].get = {
  summary: 'Fetch a single specific product record',
  tags: ['Products'],
  security: [{ cookieAuth: [] }],
  parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
  responses: {
    200: { description: 'Product found' },
    404: { description: 'Product not found' }
  }
};

router.get('/:id', productController.getProduct);

// =========================================================================
// UPDATE PRODUCT
// =========================================================================
productDocs['/api/products/{id}'].put = {
  summary: 'Partially update an existing product record',
  tags: ['Products'],
  security: [{ cookieAuth: [] }],
  parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
  requestBody: {
    content: {
      'application/json': {
        schema: {
          type: 'object',
          properties: {
            name: { type: 'string', example: 'Altered Name' },
            count: { type: 'integer', example: 10 }
          }
        }
      }
    }
  },
  responses: {
    200: { description: 'Product updated' }
  }
};

router.put('/:id', validate(updateProductSchema), productController.update);

// =========================================================================
// REMOVE PRODUCT
// =========================================================================
productDocs['/api/products/{id}'].delete = {
  summary: 'Delete a product from inventory',
  tags: ['Products'],
  security: [{ cookieAuth: [] }],
  parameters: [{ name: 'id', in: 'path', required: true, schema: { type: 'string' } }],
  responses: {
    204: { description: 'Product deleted' }
  }
};

router.delete('/:id', productController.remove);

export default router;