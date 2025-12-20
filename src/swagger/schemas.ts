import { OpenAPIV3 } from 'openapi-types';

export const driverSchemas: Record<
  string,
  OpenAPIV3.SchemaObject
> = {
  Driver: {
    type: 'object',
    properties: {
      id: { type: 'string', example: 'uuid-fake' },
      name: { type: 'string', example: 'João Silva' },
      driversLicense: { type: 'string', example: '18097184881' },
      isActive: { type: 'boolean', example: true },
      createdAt: { type: 'string', format: 'date-time' },
      updatedAt: { type: 'string', format: 'date-time' },
    },
  },

  CreateDriver: {
    type: 'object',
    required: ['name', 'driversLicense'],
    properties: {
      name: { type: 'string', example: 'João Silva' },
      driversLicense: { type: 'string', example: '18097184881' },
    },
  },
  
  UpdateDriver: {
    type: 'object',
    properties: {
      name: {
        type: 'string',
        example: 'João Atualizado',
      },
      driversLicense: {
        type: 'string',
        example: '12345678900',
      },
      isActive: {
        type: 'boolean',
        example: false,
      },
    },
    additionalProperties: false,
  },

  ErrorResponse: {
    type: 'object',
    properties: {
      message: { type: 'string', example: 'Motorista já cadastrado' },
    },
  },
};

export const automobileSchemas: Record<
  string,
  OpenAPIV3.SchemaObject
> = {
  Automobile: {
    type: 'object',
    properties: {
      id: { type: 'string', example: 'uuid-fake' },
      licensePlate: { type: 'string', example: 'XXX1111' },
      brand: { type: 'string', example: 'pegeout' },
      color: {type: 'string', example: 'gray'},
      isActive: { type: 'boolean', example: true },
      createdAt: { type: 'string', format: 'date-time' },
      updatedAt: { type: 'string', format: 'date-time' },
    },
  },

  CreateAutomobile: {
    type: 'object',
    required: ['licensePlate', 'brand', 'color'],
    properties: {
      licensePlate: { type: 'string', example: 'XXX1111' },
      brand: { type: 'string', example: 'pegeout' },
      color: { type: 'string', example: 'gray' },
    },
  },

  ErrorResponse: {
    type: 'object',
    properties: {
      message: { type: 'string', example: 'Automóvel já cadastrado' },
    },
  },
};

export const usageSchemas: Record<string, OpenAPIV3.SchemaObject> = {
  Usage: {
    type: 'object',
    properties: {
      id: { type: 'string', example: 'uuid-fake' },
      driverId: { type: 'string', format: 'uuid', example: 'uuid-driver' },
      automobileId: { type: 'string', format: 'uuid', example: 'uuid-auto' },
      reason: { type: 'string', example: 'Entrega de documentos' },
      initialDate: { type: 'string', format: 'date-time' },
      endDate: { type: 'string', format: 'date-time', nullable: true },
      // Para o seu método list() que retorna dados formatados:
      driver: { type: 'string', example: 'João Silva' },
      automobile: { type: 'string', example: 'Ford - ABC1234' }
    },
  },

  CreateUsage: {
    type: 'object',
    required: ['driverId', 'automobileId', 'reason'],
    properties: {
      driverId: { type: 'string', format: 'uuid' },
      automobileId: { type: 'string', format: 'uuid' },
      reason: { type: 'string', minLength: 3, example: 'Uso comercial' },
    },
  },
};