import { prisma } from '../config/db';
import { AppError } from '../utils/appError';

/**
 * Creates and stores a new product after verifying the user doesn't already have a product with the same name.
 */
export const createProduct = async (
    currentUserId: string,
    productPayload: { name: string; count: number; description: string; price: number }
) => {
    const productExists = await prisma.product.findFirst({ 
        where: { name: productPayload.name, ownerId: currentUserId } 
    });
    
    if (productExists) {
        throw new AppError('The product already exists in your inventory', 400);
    }

    return await prisma.product.create({
        data: {
            name: productPayload.name, 
            count: productPayload.count, 
            description: productPayload.description,
            price: productPayload.price,            
            ownerId: currentUserId 
        },
        include: {
            owner: { select: { id: true, username: true } },
        }
    });
};

/**
 * Fetches the list of products for a specific user
 */
export const getProductList = async (currentUserId: string) => {
    return await prisma.product.findMany({
        where: { ownerId: currentUserId },
        orderBy: { createdAt: 'asc' },
        include: {
            owner: { select: { id: true, username: true } }
        }
    });
};

/**
 * Fetches a specific product for a specific user
 */
export const getProduct = async (currentUserId: string, productId: string) => {
    const product = await prisma.product.findFirst({
        where: { id: productId, ownerId: currentUserId },
        include: {
            owner: { select: { id: true, username: true } }
        }
    });

    if (!product) {
        throw new AppError('Product not found or unauthorized access', 404);
    }

    return product;
};

/**
 * Updates a product's details
 */
export const updateProduct = async (currentUserId: string, productId: string, updateData: any) => {
    const product = await prisma.product.findUnique({ where: { id: productId } });

    if (!product) {
        throw new AppError('Product not found', 404);
    }

    if (product.ownerId !== currentUserId) {
        throw new AppError('You do not have permission to modify this product', 403);
    }

    return await prisma.product.update({
        where: { id: productId },
        data: updateData,
        include: {
            owner: { select: { id: true, username: true } }
        }
    });
};

/**
 * Deletes a product
 */
export const deleteProduct = async (currentUserId: string, productId: string) => {
    const product = await prisma.product.findUnique({ where: { id: productId } });

    if (!product) {
        throw new AppError('Product not found', 404);
    }

    if (product.ownerId !== currentUserId) {
        throw new AppError('You do not have permission to delete this product', 403);
    }

    await prisma.product.delete({ where: { id: productId } });
};
