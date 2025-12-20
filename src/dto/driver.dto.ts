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

export interface ListDriverDTO {
  name?: string;
  isActive?: boolean;
}