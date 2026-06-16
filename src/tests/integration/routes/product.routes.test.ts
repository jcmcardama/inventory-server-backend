import request from 'supertest';
import app from '../../../app';
import { prisma } from '../../../config/db';
import { DeepMockProxy } from 'jest-mock-extended';
import { PrismaClient } from '../../../generated/prisma/client';
import { generateAccessToken } from '../../../utils/authUtils';

// Intercept database calls dynamically using the hoisting-safe inline require pattern
jest.mock('../../../config/db', () => ({
  __esModule: true,
  prisma: require('jest-mock-extended').mockDeep(),
}));

const prismaMock = prisma as unknown as DeepMockProxy<PrismaClient>;

describe('Product Inventory Routing Pipelines - Integration Tests', () => {
  const currentUserId = 'active-inventory-owner-id';
  let mockAuthCookie: string[];

  beforeEach(() => {
    jest.clearAllMocks();
    // Issue a valid cryptographic access token to bypass the middleware gate cleanly
    const token = generateAccessToken(currentUserId);
    mockAuthCookie = [`accessToken=${token}`];
  });

  const sampleDbProduct = {
    id: 'product-uuid-999',
    name: 'Logitech Mouse',
    count: 25,
    description: 'Ergonomic wireless mouse',
    price: 49.99,
    ownerId: currentUserId,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const sampleOwnerMetadata = {
    id: currentUserId,
    username: 'jancarlo',
  };

  describe('POST /api/products (Create)', () => {
    it('should create a product and default omitted fields using Zod configurations', async () => {
      prismaMock.user.findUnique.mockResolvedValue({ id: currentUserId } as any); // Pass guard
      prismaMock.product.findFirst.mockResolvedValue(null); // No name collision
      prismaMock.product.create.mockResolvedValue({
        ...sampleDbProduct,
        description: '', // Verify default behavior
        price: 0.0,       // Verify default behavior
        owner: sampleOwnerMetadata,
      } as any);

      const res = await request(app)
        .post('/api/products')
        .set('Cookie', mockAuthCookie)
        .send({ name: 'Logitech Mouse' }); // Only sending name

      expect(res.status).toBe(201);
      expect(res.body.status).toBe('success');
      expect(res.body.data.product.description).toBe('');
      expect(res.body.data.product.price).toBe(0.0);
    });

    it('should throw a 400 Bad Request if count receives a decimal point value', async () => {
      const res = await request(app)
        .post('/api/products')
        .set('Cookie', mockAuthCookie)
        .send({ name: 'Invalid Count', count: 5.5, price: 10 });

      expect(res.status).toBe(400);
      expect(res.body.message).toBe('Validation Failed');
    });
  });

  describe('GET /api/products/:id (Read One)', () => {
    it('should securely stream single product nodes including nested owner indicators', async () => {
      prismaMock.user.findUnique.mockResolvedValue({ id: currentUserId } as any); // Pass guard
      prismaMock.product.findFirst.mockResolvedValue({
        ...sampleDbProduct,
        owner: sampleOwnerMetadata,
      } as any);

      const res = await request(app)
        .get(`/api/products/${sampleDbProduct.id}`)
        .set('Cookie', mockAuthCookie);

      expect(res.status).toBe(200);
      expect(res.body.data.product.name).toBe('Logitech Mouse');
      expect(res.body.data.product.owner.username).toBe('jancarlo');
    });
  });

  describe('PUT /api/products/:id (Update Security Bounds)', () => {
    it('should reject modifications with a 403 Forbidden if a user tries to alter another user\'s product', async () => {
      prismaMock.user.findUnique.mockResolvedValue({ id: currentUserId } as any); // Pass guard
      // Mock returns a product owned by a DIFFERENT user ID
      prismaMock.product.findUnique.mockResolvedValue({
        ...sampleDbProduct,
        ownerId: 'malicious-attacker-id',
      } as any);

      const res = await request(app)
        .put(`/api/products/${sampleDbProduct.id}`)
        .set('Cookie', mockAuthCookie)
        .send({ count: 1000 });

      expect(res.status).toBe(403);
      expect(res.body.message).toContain('You do not have permission');
    });
  });
});