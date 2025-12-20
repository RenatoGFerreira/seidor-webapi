import { Request, Response } from "express";
import { DriverService } from "../services/driver.service";
import { createDriverSchema, driverIdParamSchema, ListDriverDTO, updateDriverSchema } from "../dto/driver.dto";
const service = new DriverService();

export class DriverController {
  create(req: Request, res: Response) {
    const parsed = createDriverSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        errors: parsed.error.format(),
      });
    }

    const driver = service.create(parsed.data);
    return res.status(201).json(driver);
  }

  list(req: Request, res: Response) {
    const filters: ListDriverDTO = {
      name: req.query.name as string | undefined,
      isActive:
        req.query.isActive !== undefined
          ? req.query.isActive === 'true'
          : undefined,
    };
  
    const motoristas = service.list(filters);
    return res.json(motoristas);
  }

  getById(req: Request, res: Response) {
    const parsed = driverIdParamSchema.safeParse(req.params);
  
    if (!parsed.success) {
      return res.status(400).json({ errors: parsed.error.format() });
    }
  
    const driver = service.getById(parsed.data.id);
    return res.json(driver);
  }

  update(req: Request, res: Response) {
    const idParsed = driverIdParamSchema.safeParse(req.params);

    if (!idParsed.success) {
      return res.status(400).json({
        errors: idParsed.error.format(),
      });
    }
  
    const bodyParsed = updateDriverSchema.safeParse(req.body);
    if (!bodyParsed.success) {
      return res.status(400).json({
        errors: bodyParsed.error.format(),
      });
    }
  
    const driver = service.update(idParsed.data.id, bodyParsed.data);
    return res.json(driver);
  }

  softDelete(req: Request, res: Response){
    const idParsed = driverIdParamSchema.safeParse(req.params);
    
    if (!idParsed.success) {
      return res.status(400).json({
        errors: idParsed.error.format(),
      });
    }

    const driver = service.softDelete(idParsed.data.id)
    return res.status(200).json(driver);

  }

  hardDelete(req: Request, res: Response) {
    const idParsed = driverIdParamSchema.safeParse(req.params);
  
    if (!idParsed.success) {
      return res.status(400).json({
        errors: idParsed.error.format(),
      });
    }
  
    service.hardDelete(idParsed.data.id);
  
    return res.status(204).send();
  }
}
