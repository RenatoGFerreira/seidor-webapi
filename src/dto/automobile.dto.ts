import { z } from "zod";

const BRAZILIAN_PLATE_REGEX = /^[A-Z]{3}[0-9][A-Z0-9][0-9]{2}$/;

export const createAutomobileSchema = z.object({
    licensePlate: z.string().toUpperCase().regex(BRAZILIAN_PLATE_REGEX,"A placa deve seguir o padrão brasileiro (ABC1234 ou ABC1D23)"),
    brand: z.string().min(1, "A marca do veículo é obrigatória"),
    color: z.string().min(1, "A cor do veículo é obrigatória"),
});

export const listAutomobileSchema = z.object({
    brand: z.string().optional(),
    color: z.string().optional(),
    isActive: z
      .enum(['true', 'false'])
      .optional()
      .transform(v => v === undefined ? undefined : v === 'true')
      .optional(),
  });

  export const automobileIdParamSchema = z.object({
    id: z.string().uuid(),
  });

  export const updateAutomobileSchema = z.object({
    licensePlate: z.string().toUpperCase().regex(BRAZILIAN_PLATE_REGEX,"A placa deve seguir o padrão brasileiro (ABC1234 ou ABC1D23)").optional(),
    brand: z.string().min(1, "A marca do veículo é obrigatória").optional(),
    color: z.string().min(1, "A cor do veículo é obrigatória").optional(),
    isActive: z.boolean().optional(),
  }).refine(
    data => Object.keys(data).length > 0,
    { message: 'Informe ao menos um campo para atualização' }
  );

export type CreateAutomobileDTO = z.infer<typeof createAutomobileSchema>;
export type ListAutomobileDTO = z.infer<typeof listAutomobileSchema>;
export type UpdateAutomobileDTO = z.infer<typeof updateAutomobileSchema>;