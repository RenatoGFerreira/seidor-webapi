import { OpenAPIV3 } from 'openapi-types';
import { automobilePath, driverPaths, usagePaths } from './paths';
import { automobileSchemas, driverSchemas, usageSchemas } from './schemas';

export const swaggerSpec: OpenAPIV3.Document = {
  openapi: '3.0.0',
  info: {
    title: 'Seidor WebAPI',
    description: 'API para gerenciamento de motoristas, carros e suas utilizações.',
    version: '1.0.0',
  },
  servers: [
    {
      url: 'http://localhost:3004',
    },
  ],
  paths: {
    ...driverPaths,
    ...automobilePath,
    ...usagePaths
  },
  components: {
    schemas: {
      ...driverSchemas,
      ...automobileSchemas,
      ...usageSchemas
    },
  },
};
