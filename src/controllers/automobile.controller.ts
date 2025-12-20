import { Request, Response } from 'express';
import { AutomobileService } from '../services/automobile.service';
import {
  automobileIdParamSchema,
  updateAutomobileSchema,
  createAutomobileSchema,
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

  getById(req: Request, res: Response) {
    const parsed = automobileIdParamSchema.safeParse(req.params);
    
    if (!parsed.success) {
      return res.status(400).json({ errors: parsed.error.format() });
    }
    
    const automobile = service.getById(parsed.data.id);
      return res.json(automobile);
  }
  
  update(req: Request, res: Response) {
    const idParsed = automobileIdParamSchema.safeParse(req.params);
  
    if (!idParsed.success) {
      return res.status(400).json({
        errors: idParsed.error.format(),
      });
    }
    
    const bodyParsed = updateAutomobileSchema.safeParse(req.body);
    if (!bodyParsed.success) {
      return res.status(400).json({
        errors: bodyParsed.error.format(),
      });
  }
    
    const automobile = service.update(idParsed.data.id, bodyParsed.data);
    return res.json(automobile);
  }

  softDelete(req: Request, res: Response){
      const idParsed = automobileIdParamSchema.safeParse(req.params);
      
      if (!idParsed.success) {
        return res.status(400).json({
          errors: idParsed.error.format(),
        });
      }
  
      const automobile = service.softDelete(idParsed.data.id)
      return res.status(200).json(automobile);
  
  }
  
  hardDelete(req: Request, res: Response) {
    const idParsed = automobileIdParamSchema.safeParse(req.params);
    
    if (!idParsed.success) {
      return res.status(400).json({
        errors: idParsed.error.format(),
      });
    }
    
    service.hardDelete(idParsed.data.id);
    
    return res.status(204).send();
  }
}