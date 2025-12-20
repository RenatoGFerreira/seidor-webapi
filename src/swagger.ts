import swaggerJsdoc from 'swagger-jsdoc';

export const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'WebApi Seidor',
      version: '1.0.0',
      description: 'API for drivers, cars and uses'
    },
    servers: [
      {
        url: 'http://localhost:3004'
      }
    ]
  },
  apis: ['src/routes/*.ts'] 
});
