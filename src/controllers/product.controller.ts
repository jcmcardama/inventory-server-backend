import { Request, Response } from 'express';
import * as productService from '../services/product.service';
import { AppError } from '../utils/appError';

export const create = async (req: Request, res: Response) => {
    // Extract the current user ID safely from our auth guard population
    const currentUserId = req.user?.id as string;

    const product = await productService.createProduct(currentUserId, req.body);

    res.status(201).json({
        status: 'success',
        data: { product }
    });
};

export const getProductList = async (req: Request, res: Response) => {
    const currentUserId = req.user?.id as string;
    const products = await productService.getProductList(currentUserId);

    res.status(200).json({
        status: 'success',
        data: { products }
    });
};

export const getProduct = async (req: Request, res: Response) => {
    const currentUserId = req.user?.id as string;
    const productId = req.params.id as string;
    const product = await productService.getProduct(currentUserId, productId);

    res.status(200).json({
        status: 'success',
        data: { product }
    });
};

export const update = async (req: Request, res: Response) => {
    const currentUserId = req.user?.id as string;
    const productId = req.params.id as string;

    const updatedProduct = await productService.updateProduct(currentUserId, productId, req.body);

    res.status(200).json({
        status: 'success',
        data: { product: updatedProduct }
    });
};

export const remove = async (req: Request, res: Response) => {
    const currentUserId = req.user?.id as string;
    const productId = req.params.id as string;

    await productService.deleteProduct(currentUserId, productId);

    res.status(204).json({
        status: 'success',
        data: null
    });
};