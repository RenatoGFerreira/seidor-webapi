import { z } from "zod";

export const createDriverSchema = z.object({
  name: z
    .string()
    .min(2, "Nome muito curto")
    .regex(/^[A-Za-zÀ-ÿ\s]+$/, "Nome deve conter apenas letras"),

  driversLicense: z
    .string()
    .regex(/^\d+$/, "CNH deve conter apenas números")
    .min(9, "CNH inválida"),
});

export type CreateDriverDTO = z.infer<typeof createDriverSchema>;

export const driverIdParamSchema = z.object({
  id: z.string().uuid(),
});

export type DriverIdParamDTO = z.infer<typeof driverIdParamSchema>;

export const listDriverQuerySchema = z.object({
  name: z.string().optional(),
  isActive: z
    .enum(["true", "false"])
    .optional()
    .transform(v => (v === undefined ? undefined : v === 'true')),
}).partial();

export type ListDriverDTO = z.infer<typeof listDriverQuerySchema>;
