import { OpenAPIV3 } from 'openapi-types';

export const driverPaths: OpenAPIV3.PathsObject = {
  '/drivers': {
    post: {
      tags: ['Drivers'],
      summary: 'Criar motorista',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              $ref: '#/components/schemas/CreateDriver',
            },
          },
        },
      },
      responses: {
        201: {
          description: 'Motorista criado com sucesso',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/Driver',
              },
            },
          },
        },
        409: {
          description: 'CNH já cadastrada',
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/ErrorResponse',
              },
            },
          },
        },
      },
    },

    get: {
      tags: ['Drivers'],
      summary: 'Listar motoristas',
      parameters: [
        {
          name: 'name',
          in: 'query',
          schema: { type: 'string' },
        },
        {
          name: 'isActive',
          in: 'query',
          schema: { type: 'boolean' },
        },
      ],
      responses: {
        200: {
          description: 'Lista de motoristas',
          content: {
            'application/json': {
              schema: {
                type: 'array',
                items: {
                  $ref: '#/components/schemas/Driver',
                },
              },
            },
          },
        },
      },
    },
  },
  '/drivers/{id}': {
  get: {
    tags: ['Drivers'],
    summary: 'Buscar motorista por ID',
    parameters: [
      {
        name: 'id',
        in: 'path',
        required: true,
        schema: {
          type: 'string',
          format: 'uuid',
        },
      },
    ],
    responses: {
      200: {
        description: 'Motorista encontrado',
        content: {
          'application/json': {
            schema: {
              $ref: '#/components/schemas/Driver',
            },
          },
        },
      },
      404: {
        description: 'Motorista não encontrado',
      },
    },
  },
},

};
