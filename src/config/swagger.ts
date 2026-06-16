import { Application } from 'express';
import swaggerJSDoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import { authDocs } from '../routes/auth.routes';
import { userDocs } from '../routes/user.routes';
import { productDocs } from '../routes/product.routes';

const options: swaggerJSDoc.Options = {
    definition: {
        openapi: '3.0.0',
        info: {
        title: 'Inventory Backend API',
        version: '1.0.0',
        description: 'Inventory tracking system API documentation.',
        },
        servers: [
        {
            url: '/',
            description: `${process.env.NODE_ENV} Server`,
        },
        ],
        components: {},
        paths: {
            ...authDocs,
            ...userDocs,
            ...productDocs,
        }
    },
    apis: [],
};

const swaggerSpec = swaggerJSDoc(options);

export const setupSwagger = (app: Application): void => {
    app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
};