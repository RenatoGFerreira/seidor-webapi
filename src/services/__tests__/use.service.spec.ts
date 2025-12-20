jest.mock('uuid', () => ({
    v4: () => 'uuid-fake'
  }));

import { UseService } from '../use.service';
import { uses } from '../../repositories/use.repository';
import { drivers } from '../../repositories/driver.repository';
import { automobiles } from '../../repositories/automobile.repository';
import { AppError } from '../../errors/app.error';

describe('UseService', () => {
  let service: UseService;

  beforeEach(() => {
    service = new UseService();
    uses.length = 0;
    drivers.length = 0;
    automobiles.length = 0;

    drivers.push({ id: 'driver-1', name: 'Outro Motorista', driversLicense: '44832818500', createdAt: new Date(), updatedAt: new Date() , isActive: true });
    automobiles.push({ 
        id: 'auto-1', 
        licensePlate: 'ABC1234', 
        brand: 'Ford', 
        color: 'Azul', 
        isActive: true,
        createdAt: new Date(),
        updatedAt: new Date()
    });
  });

  it('Deve registrar o início de uso de um automóvel', () => {
    const usage = service.startUse({
      driverId: 'driver-1',
      automobileId: 'auto-1',
      reason: 'Entrega de mercadorias'
    });

    expect(usage).toHaveProperty('id');
    expect(usage.initialDate).toBeInstanceOf(Date);
    expect(usage.endDate).toBeUndefined();
  });

  it('Não deve permitir que um motorista use dois carros ao mesmo tempo', () => {
    service.startUse({ driverId: 'driver-1', automobileId: 'auto-1', reason: 'Uso 1' });

    automobiles.push({ id: 'auto-2', licensePlate: 'XYZ9999', brand: 'Fiat', color: 'Preto', isActive: true, createdAt: new Date(), updatedAt: new Date() });

    const act = () => service.startUse({ driverId: 'driver-1', automobileId: 'auto-2', reason: 'Uso 2' });

    expect(act).toThrow(AppError);
    expect(act).toThrow('Este motorista já está utilizando um automóvel');
  });

  it('Não deve permitir que um automóvel seja usado por dois motoristas ao mesmo tempo', () => {
    service.startUse({ driverId: 'driver-1', automobileId: 'auto-1', reason: 'Uso 1' });

    drivers.push({ 
        id: 'driver-2', 
        name: 'Segundo Motorista', 
        driversLicense: '999999999', 
        createdAt: new Date(), 
        updatedAt: new Date(), 
        isActive: true 
    });

    const act = () => service.startUse({ 
        driverId: 'driver-2', 
        automobileId: 'auto-1', 
        reason: 'Tentativa de roubo de vaga' 
    });

    expect(act).toThrow(AppError);
    expect(act).toThrow('Este automóvel já está em uso por outro motorista');
});

  it('Deve finalizar um uso com sucesso', () => {
    const usage = service.startUse({ driverId: 'driver-1', automobileId: 'auto-1', reason: 'Teste' });
    
    const finishedUsage = service.endUse(usage.id);

    expect(finishedUsage.endDate).toBeInstanceOf(Date);
  });

  it('Não deve permitir finalizar um uso que já foi encerrado', () => {
    const usage = service.startUse({ driverId: 'driver-1', automobileId: 'auto-1', reason: 'Teste' });
    service.endUse(usage.id); 

    const act = () => service.endUse(usage.id); 

    expect(act).toThrow(AppError);
    expect(act).toThrow('Utilização já finalizada');
  });
});