import { OpenAPIV3 } from 'openapi-types';

export const driverPaths: OpenAPIV3.PathsObject = {
  '/drivers': {
    post: {
      tags: ['Motoristas'],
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
      tags: ['Motoristas'],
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
      tags: ['Motoristas'],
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
    put: {
      tags: ['Motoristas'],
      summary: 'Atualizar motorista',
      description: 'Atualiza parcialmente os dados de um motorista',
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
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: {
              $ref: '#/components/schemas/UpdateDriver',
            },
          },
        },
      },
      responses: {
        200: {
          description: 'Motorista atualizado com sucesso',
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
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/ErrorResponse',
              },
            },
          },
        },
        400: {
          description: 'Erro de validação',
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
    delete: {
      tags: ['Motoristas'],
      summary: 'Remove um motorista definitivamente',
      parameters: [
        {
          name: 'id',
          in: 'path',
          required: true,
          schema: { type: 'string', format: 'uuid' },
        },
      ],
      responses: {
        204: {
          description: 'Motorista removido com sucesso',
        },
        404: {
          description: 'Motorista não encontrado',
        },
      },
    }
  },
' /drivers/{id}/inativar': {
    patch: {
      tags: ['Motoristas'],
      summary: 'Inativar motorista (soft delete)',
      description: 'Marca o motorista como inativo sem removê-lo do sistema',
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
          description: 'Motorista inativado com sucesso',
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
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/ErrorResponse',
              },
            },
          },
        },
        400: {
          description: 'ID inválido',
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
  },
};

export const automobilePath: OpenAPIV3.PathsObject = {
  '/automobile': {
    post: {
      tags: ['Automóveis'],
      summary: 'Criar automóvel',
      requestBody: {
        required: true,
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/CreateAutomobile' },
          },
        },
      },
      responses: {
        201: {
          description: 'Automóvel criado com sucesso',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/Automobile' },
            },
          },
        },
        409: {
          description: 'Automóvel já cadastrado',
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/ErrorResponse' },
            },
          },
        },
      },
    },

    get: {
      tags: ['Automóveis'],
      summary: 'Listar automóveis',
      parameters: [
        {
          name: 'brand',
          in: 'query',
          schema: { type: 'string' },
          description: 'Filtrar por marca'
        },
        {
          name: 'color',
          in: 'query',
          schema: { type: 'string' },
          description: 'Filtrar por cor'
        },
        {
          name: 'isActive',
          in: 'query',
          schema: { type: 'boolean', default: true },
          description: 'Filtrar por status ativo/inativo'
        },
      ],
      responses: {
        200: {
          description: 'Lista de automóveis',
          content: {
            'application/json': {
              schema: {
                type: 'array',
                items: { $ref: '#/components/schemas/Automobile' },
              },
            },
          },
        },
      },
    },
  },
  '/automobile/{id}': {
    get: {
      tags: ['Automóveis'],
      summary: 'Obter automóvel por ID',
      parameters: [
        { name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } }
      ],
      responses: {
        200: {
          description: 'Automóvel encontrado',
          content: { 'application/json': { schema: { $ref: '#/components/schemas/Automobile' } } }
        },
        404: { 
          description: 'Automóvel não encontrado',
          content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } }
        }
      }
    },

    put: {
      tags: ['Automóveis'],
      summary: 'Atualizar automóvel',
      parameters: [
        { name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } }
      ],
      requestBody: {
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/UpdateAutomobile' }
          }
        }
      },
      responses: {
        200: {
          description: 'Automóvel atualizado com sucesso',
          content: { 'application/json': { schema: { $ref: '#/components/schemas/Automobile' } } }
        },
        400: { description: 'Dados de atualização inválidos' },
        404: { description: 'Automóvel não encontrado' }
      }
    },

    delete: {
      tags: ['Automóveis'],
      summary: 'Excluir automóvel permanentemente (Hard Delete)',
      parameters: [
        { name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } }
      ],
      responses: {
        204: { description: 'Automóvel excluído com sucesso' },
        404: { description: 'Automóvel não encontrado' }
      }
    }
  },

  '/automobile/{id}/inativar': {
    patch: {
      tags: ['Automóveis'],
      summary: 'Inativar automóvel (Soft Delete)',
      parameters: [
        { name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } }
      ],
      responses: {
        200: {
          description: 'Automóvel inativado com sucesso',
          content: { 'application/json': { schema: { $ref: '#/components/schemas/Automobile' } } }
        },
        404: { description: 'Automóvel não encontrado' }
      }
    }
  }
}

export const usagePaths: OpenAPIV3.PathsObject = {
  '/usages': {
    post: {
      tags: ['Utilização'],
      summary: 'Registrar início de uso',
      description: 'Cria um novo registro de uso. Valida se motorista e carro estão disponíveis.',
      requestBody: {
        required: true,
        content: {
          'application/json': { schema: { $ref: '#/components/schemas/CreateUsage' } },
        },
      },
      responses: {
        201: {
          description: 'Uso registrado com sucesso',
          content: { 'application/json': { schema: { $ref: '#/components/schemas/Usage' } } },
        },
        400: {
          description: 'Regra de negócio violada (Motorista ou Carro ocupado)',
          content: { 'application/json': { schema: { $ref: '#/components/schemas/ErrorResponse' } } },
        },
        404: { description: 'Motorista ou Carro não encontrado' }
      },
    },
    get: {
      tags: ['Utilização'],
      summary: 'Listar todas as utilizações',
      responses: {
        200: {
          description: 'Lista de utilizações com nomes de motoristas e carros',
          content: {
            'application/json': {
              schema: { type: 'array', items: { $ref: '#/components/schemas/Usage' } },
            },
          },
        },
      },
    },
  },
  '/usages/{id}/finalizar': {
    put: {
      tags: ['Utilização'],
      summary: 'Finalizar uso de automóvel',
      parameters: [
        { name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } }
      ],
      responses: {
        200: {
          description: 'Uso finalizado com sucesso',
          content: { 'application/json': { schema: { $ref: '#/components/schemas/Usage' } } },
        },
        400: { description: 'Utilização já finalizada' },
        404: { description: 'Registro de utilização não encontrado' }
      },
    },
  },
};