import { z } from "zod"


export const createUseSchema = z.object({
  driverId: z.string().uuid(),
  automobileId: z.string().uuid(),
  reason: z.string().min(3)
});

export type CreateUseDTO = z.infer<typeof createUseSchema>;
