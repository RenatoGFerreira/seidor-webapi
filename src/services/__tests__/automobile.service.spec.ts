jest.mock('uuid', () => ({
    v4: () => 'uuid-fake'
  }));

import { AutomobileService } from '../automobile.service';
import { automobiles } from '../../repositories/automobile.repository';
import { AppError } from '../../errors/app.error';

describe('AutomobileService', () => {
    const service = new AutomobileService();

    beforeEach(() => {
        automobiles.length = 0;
    });

    it('Deve criar um automovel ativo.', () => {
        const automobile = service.create({
            licensePlate: 'ppp1414',
            brand: 'Ford',
            color: 'Preto',
        });

        expect(automobile).toHaveProperty('id');
        expect(automobile.brand).toBe('ford');
        expect(automobile.licensePlate).toBe('PPP1414');
        expect(automobile.color).toBe('preto')
        expect(automobile.isActive).toBe(true);
    })

    it('Deve gerar lista de automoveis.', () => {
        service.create({licensePlate: 'ppp1414', brand: 'Ford', color: 'Preto',});
        service.create({licensePlate: 'aaa1212', brand: 'Fiat', color: 'Vermelho',});
    
        const automobilesList = service.list();
    
        expect(automobilesList.length).toBe(2);
    })

    it('Não deve permitir o cadastro de dois automóveis com a mesma placa', () => {
        service.create({ licensePlate: 'ABC1234', brand: 'Ford', color: 'Azul' });
        const act = () => service.create({ licensePlate: 'abc1234', brand: 'Fiat', color: 'Preto' });
    
        expect(act).toThrow(AppError);
        expect(act).toThrow('Veículo já cadastrado');
        try {
            act();
        } catch (error: any) {
            expect(error.statusCode).toBe(409);
        }
    });

    it('Deve lançar um erro 404 ao buscar um ID que não existe', () => {
        const act = () => service.getById('id-inexistente');
    
        expect(act).toThrow(AppError);
        expect(act).toThrow('Automóvel não encontrado');
    });

    it('Deve filtrar automóveis pela cor', () => {
        service.create({ licensePlate: 'AAA1111', brand: 'Ford', color: 'Azul' });
        service.create({ licensePlate: 'BBB2222', brand: 'Fiat', color: 'Preto' });
    
        const filtered = service.list({ color: 'Azul' });
    
        expect(filtered.length).toBe(1);
        expect(filtered[0].color).toBe('azul');
    });

    it('Deve inativar um automóvel com sucesso (Soft Delete)', () => {
        const automobile = service.create({
            licensePlate: 'ABC1234',
            brand: 'Ford',
            color: 'Azul',
        });
    
        const result = service.softDelete(automobile.id);
    
        expect(result.isActive).toBe(false);
        expect(result.updatedAt.getTime()).toBeGreaterThanOrEqual(automobile.createdAt.getTime());
    });
    
    it('Deve retornar o automóvel mesmo se ele já estiver inativo.', () => {
        const automobile = service.create({ licensePlate: 'XYZ9999', brand: 'Fiat', color: 'Verde' });
        
        service.softDelete(automobile.id); 
        const result = service.softDelete(automobile.id); 
    
        expect(result.isActive).toBe(false);
    });

    it('Deve remover permanentemente um automóvel (Hard Delete)', () => {
        const automobile = service.create({
            licensePlate: 'HAR1234',
            brand: 'Ferrari',
            color: 'Vermelho',
        });
            service.hardDelete(automobile.id);
    
        const act = () => service.getById(automobile.id);
        expect(act).toThrow(AppError);
        expect(act).toThrow('Automóvel não encontrado');
    });
    
    it('Deve lançar erro 404 ao tentar remover um ID inexistente no Hard Delete', () => {
        const act = () => service.hardDelete('id-que-nao-existe');
    
        expect(act).toThrow(AppError);
        try {
            act();
        } catch (error: any) {
            expect(error.statusCode).toBe(404);
        }
    });
})