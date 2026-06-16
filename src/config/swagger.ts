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
        title: 'Inventory & Auth Backend API',
        version: '1.0.0',
        description: 'Production-ready user authentication and inventory tracking system API documentation.',
        },
        servers: [
        {
            url: 'http://localhost:3000',
            description: 'Local Development Server',
        },
        ],
        components: {
        securitySchemes: {
            cookieAuth: {
            type: 'apiKey',
            in: 'cookie',
            name: 'accessToken',
            description: 'Secure HTTP-only JWT token container for authenticated workflows.',
            },
        },
        },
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