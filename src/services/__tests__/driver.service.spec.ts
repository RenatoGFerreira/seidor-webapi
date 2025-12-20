jest.mock('uuid', () => ({
    v4: () => 'uuid-fake'
  }));

import { DriverService } from '../driver.service';
import { drivers } from '../../repositories/driver.repository';
import { AppError } from '../../errors/app.error';

describe('DriverService', () => {
    const service = new DriverService();

    beforeEach(() => {
        drivers.length = 0;
    });

    it('Deve criar um motorista ativo.', () => {
        const driver = service.create({
            name: 'João      ',
            driversLicense: '        18097184881'
        });

        expect(driver).toHaveProperty('id');
        expect(driver.name).toBe('João');
        expect(driver.driversLicense).toBe('18097184881');
        expect(driver.isActive).toBe(true);
    })

    it('Deve gerar lista de motoristas.', () => {
        service.create({ name: 'João', driversLicense: '71403162857' });
        service.create({ name: 'Maria', driversLicense: '23429164805' });
    
        const driversList = service.list();
    
        expect(driversList.length).toBe(2);
    })

    it('Não deve permitir CNH duplicada.', () => {
        service.create({ name: 'João', driversLicense: '23429164805' });
      
        expect(() => {
          service.create({ name: 'Maria', driversLicense: '23429164805' });
        }).toThrow('Motorista já cadastrado');
    });

    it('Deve filtrar motoristas pelo nome, ignorando maiúsculas/minúsculas.', () => {
        service.create({ name: 'João Silva', driversLicense: '66644928597' });
        service.create({ name: 'Maria Miranda', driversLicense: '16781631307' });
      
        const driversList = service.list({ name: 'joão' });
      
        expect(driversList).toHaveLength(1);
        expect(driversList[0]).toMatchObject({
          name: 'João Silva',
        });
    });

    it('Deve permitir busca por nome sem diferenciar maiúsculas e minúsculas.', () => {
        service.create({ name: 'JOÃO SILVA', driversLicense: '66644928597' });
      
        const driversList = service.list({ name: 'joão' });
      
        expect(driversList).toHaveLength(1);
    });

    it('Deve atualizar um motorista.', () => {
        const driver = service.create({ name: 'João', driversLicense: '03264665471' });
    
        const atualizado = service.update(driver.id, {
          name: 'João Atualizado',
          isActive: false
        });
    
        expect(atualizado.name).toBe('João Atualizado');
        expect(atualizado.isActive).toBe(false);
    });

    it('Deve lançar AppError ao atualizar motorista inexistente.', () => {
        expect(() =>
          service.update('id-invalido', { name: 'Teste' })
        ).toThrow(AppError);
    });

    it('Deve inativar um motorista (soft delete).', () => {
        const driver = service.create({
          name: 'João',
          driversLicense: '123456789'
        });
      
        const inativado = service.softDelete(driver.id);
      
        expect(inativado.isActive).toBe(false);
    });
      
    it('Deve lançar erro ao inativar motorista inexistente.', () => {
        expect(() =>
          service.softDelete('id-invalido')
        ).toThrow(AppError);
    });

    it('Deve remover um motorista definitivamente.', () => {
        const driver = service.create({
          name: 'Manuel da Silva',
          driversLicense: '55265103160'
        });
      
        service.hardDelete(driver.id);
      
        expect(() => service.getById(driver.id)).toThrow('Motorista não encontrado');
    });

    it('Deve lançar erro ao remover motorista inexistente.', () => {
        expect(() => {
          service.hardDelete('id-invalido');
        }).toThrow(AppError);
    }); 
})