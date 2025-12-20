import { Request, Response } from 'express';
import { AutomobileService } from '../services/automobile.service';
import {
  createAutomobileSchema,
  ListAutomobileDTO,
  listAutomobileSchema
} from '../dto/automobile.dto'

const service = new AutomobileService();

export class AutomobileController {
  create(req: Request, res: Response) {
    const parsed = createAutomobileSchema.safeParse(req.body)
    if (!parsed.success) {
        return res.status(400).json({
          errors: parsed.error.format(),
        });
    }
    const automobile = service.create(parsed.data);
    return res.status(201).json(automobile);
  }

  list(req: Request, res: Response) {
    const parsed = listAutomobileSchema.safeParse(req.query);

    if (!parsed.success) {
    return res.status(400).json({
        errors: parsed.error.format(),
    });
    }

    return res.json(service.list(parsed.data));
  }

}