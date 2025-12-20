import { drivers } from "../repositories/driver.repository";
import { CreateDriverDTO, ListDriverDTO, UpdateDriverDTO } from "../dto/driver.dto";
import { Driver } from "../models/driver.model";
import { v4 as uuid} from 'uuid'
import { AppError } from "../errors/app.error";

export class DriverService{
    create(data: CreateDriverDTO): Driver {
        const license = data.driversLicense.trim();
        const alreadyExists = drivers.some(
          d => d.driversLicense === license
        );
      
        if (alreadyExists) {
          throw new AppError("Motorista já cadastrado", 409);
        }
      
        const now = new Date();
      
        const driver: Driver = {
          id: uuid(),
          name: data.name.trim(), 
          driversLicense: license,
          isActive: true,
          createdAt: now,
          updatedAt: now
        };
      
        drivers.push(driver);
        return driver;
    }

    list(filters: ListDriverDTO = {}): Driver[] {
      const {
        name,
        isActive = true, 
      } = filters;
    
      return drivers
        .filter(d =>
          d.isActive === isActive &&
          (!name || d.name.toLowerCase().includes(name.toLowerCase()))
        )
        .sort((a, b) => a.name.localeCompare(b.name));
    }

    getById(id: string): Driver | undefined {
      const driver = drivers.find(d =>d.id === id);
      if(!driver){
        throw new AppError('Motorista não encontrado', 404);
      }
      return driver
    }

    update(id: string, data: UpdateDriverDTO) {
      const driver = this.getById(id);
    
      if (!driver) {
        throw new AppError('Motorista não encontrado', 404);
      }
    
      if (data.name !== undefined) driver.name = data.name;
      if (data.driversLicense !== undefined) driver.driversLicense = data.driversLicense;
      if (data.isActive !== undefined) driver.isActive = data.isActive;
    
      driver.updatedAt = new Date();
      return driver;
    }

    softDelete(id: string): Driver {
      const driver = this.getById(id);
    
      if (!driver) {
        throw new AppError('Motorista não encontrado', 404);
      }
      if (!driver.isActive) {
        return driver;
      }
    
      driver.isActive = false;
      driver.updatedAt = new Date();
    
      return driver;
    }

    hardDelete(id: string): void {
      const index = drivers.findIndex(d => d.id === id);
    
      if (index === -1) {
        throw new AppError('Motorista não encontrado', 404);
      }
    
      drivers.splice(index, 1);
    }
}