import { automobiles } from '../repositories/automobile.repository';
import { Automobile } from '../models/automobile.model';
import { CreateAutomobileDTO, UpdateAutomobileDTO, ListAutomobileDTO } from '../dto/automobile.dto';
import { v4 as uuid } from 'uuid';
import { AppError } from "../errors/app.error";

export class AutomobileService {
    create(data: CreateAutomobileDTO): Automobile {
      const now = new Date();
      const licensePlate = data.licensePlate.trim().toUpperCase();
      const alreadyExists = automobiles.some(
        a => a.licensePlate === licensePlate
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

    getById(id: string): Automobile | undefined {
      const automobile = automobiles.find(a =>a.id === id);
      if(!automobile){
        throw new AppError('Automóvel não encontrado', 404);
      }
      return automobile
    }
    
    update(id: string, data: UpdateAutomobileDTO) {
      const automobile = this.getById(id);
        
      if (!automobile) {
        throw new AppError('Automovel não encontrado', 404);
      }
        
      if (data.licensePlate !== undefined) automobile.licensePlate = data.licensePlate;
      if (data.brand !== undefined) automobile.brand = data.brand;
      if (data.color !== undefined) automobile.color = data.color;
      if (data.isActive !== undefined) automobile.isActive = data.isActive;
        
      automobile.updatedAt = new Date();
      return automobile;
    }

    softDelete(id: string): Automobile {
      const automobile = this.getById(id);
      
      if (!automobile) {
        throw new AppError('Automóvel não encontrado', 404);
      }
      if (!automobile.isActive) {
        return automobile;
      }
      
      automobile.isActive = false;
      automobile.updatedAt = new Date();
      
      return automobile;
    }
  
    hardDelete(id: string): void {
      const index = automobiles.findIndex(a => a.id === id);
      
      if (index === -1) {
        throw new AppError('Automóvel não encontrado', 404);
      }
      
      automobiles.splice(index, 1);
    }
}