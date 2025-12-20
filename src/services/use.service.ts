import { uses } from '../repositories/use.repository';
import { drivers } from '../repositories/driver.repository';
import { automobiles } from '../repositories/automobile.repository';
import { Use } from '../models/use.model';
import { CreateUseDTO } from '../dto/use.dto';
import { v4 as uuid } from 'uuid';
import { AppError } from '../errors/app.error';

export class UseService {
    startUse(data: CreateUseDTO): Use {
        const driver = drivers.find(d => d.id === data.driverId);
        if (!driver || !driver.isActive) {
            throw new AppError('Motorista não encontrado ou inativo', 404);
        }

        const driverInUse = uses.find(u => u.driverId === data.driverId && !u.endDate);
        if (driverInUse) {
            throw new AppError('Este motorista já está utilizando um automóvel', 400); 
        }

        const automobile = automobiles.find(a => a.id === data.automobileId);
        if (!automobile || !automobile.isActive) {
          throw new AppError('Automóvel não encontrado ou inativo', 404);
        }

        const automobileInUse = uses.find(u => u.automobileId === data.automobileId && !u.endDate);
        if (automobileInUse) {
            throw new AppError('Este automóvel já está em uso por outro motorista', 400);
        }

        const use: Use = {
            id: uuid(),
            ...data,
            initialDate: new Date()
        };
        
        uses.push(use);
        return use;
    }

    endUse(id: string): Use {
        const use = uses.find(u => u.id === id);
        if (!use) {
            throw new AppError('Utilização não encontrada', 400) 
        }
    
        if (use.endDate) {
            throw new AppError('Utilização já finalizada', 400);
        }
    
        use.endDate = new Date();
        return use;
      }
      list() {
        return uses.map(u => {
          const driver = drivers.find(m => m.id === u.driverId);
          const automobile = automobiles.find(a => a.id === u.automobileId);
    
          return {
            id: u.id,
            initialDate: u.initialDate,
            endDate: u.endDate,
            reason: u.reason,
            driver: driver?.name,
            automobile: automobile
              ? `${automobile.brand} - ${automobile.licensePlate}`
              : null
          };
        });
}
}