import { z } from "zod";

const BRAZILIAN_PLATE_REGEX = /^[A-Z]{3}[0-9][A-Z0-9][0-9]{2}$/;

export const createAutomobileSchema = z.object({
    licensePlate: z.string().regex(BRAZILIAN_PLATE_REGEX,"A placa deve seguir o padrão brasileiro (ABC1234 ou ABC1D23)"),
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

export type CreateAutomobileDTO = z.infer<typeof createAutomobileSchema>;
export type ListAutomobileDTO = z.infer<typeof listAutomobileSchema>;