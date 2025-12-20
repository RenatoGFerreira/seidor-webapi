import { Request, Response } from 'express';
import { UseService } from '../services/use.service';
import { createUseSchema } from '../dto/use.dto';
import { automobileIdParamSchema } from '../dto/automobile.dto'; // Reaproveitando a validação de UUID

export class UseController {
  constructor(private useService = new UseService()) {}

  startUse(req: Request, res: Response) {
    const data = createUseSchema.parse(req.body);

    const use = this.useService.startUse(data);

    return res.status(201).json(use);
  }

  endUse(req: Request, res: Response) {
    const { id } = automobileIdParamSchema.parse(req.params);
    const use = this.useService.endUse(id);
    
    return res.status(200).json(use);
  }

  list(_req: Request, res: Response) {
    const usages = this.useService.list();
    return res.status(200).json(usages);
  }
}