import { automobiles } from '../repositories/automobile.repository';
import { Automobile } from '../models/automobile.model';
import { CreateAutomobileDTO, createAutomobileSchema, ListAutomobileDTO } from '../dto/automobile.dto';
import { v4 as uuid } from 'uuid';
import { AppError } from "../errors/app.error";

export class AutomobileService {
    create(data: CreateAutomobileDTO): Automobile {
      const now = new Date();
      const licensePlate = data.licensePlate.trim().toUpperCase();
      const alreadyExists = automobiles.some(
        d => d.licensePlate === licensePlate
      );
      if (alreadyExists) {
              throw new AppError("Veículo já cadastrado", 409);
      }
      const brand = data.brand.trim().toLowerCase();
      const color = data.color.trim().toLowerCase();
  
      const automobile: Automobile = {
        id: uuid(),
        licensePlate: licensePlate,
        brand: brand,
        color: color,
        isActive: true,
        createdAt: now,
        updatedAt: now
      };
  
      automobiles.push(automobile);
      return automobile;
    }

    list(filters: ListAutomobileDTO = {}): Automobile[] {
        const {
          brand,
          color,
          isActive = true
        } = filters;
      
        return automobiles.filter(a =>
          a.isActive === isActive &&
          (!brand || a.brand.includes(brand.toLowerCase())) &&
          (!color || a.color.includes(color.toLowerCase()))
        );
      }
}