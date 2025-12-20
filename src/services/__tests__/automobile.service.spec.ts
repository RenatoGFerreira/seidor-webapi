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

    it('Deve gerar lista de motoristas.', () => {
        service.create({licensePlate: 'ppp1414', brand: 'Ford', color: 'Preto',});
        service.create({licensePlate: 'aaa1212', brand: 'Fiat', color: 'Vermelho',});
    
        const automobilesList = service.list();
    
        expect(automobilesList.length).toBe(2);
    })

    it('Não deve permitir o cadastro de dois veículos com a mesma placa', () => {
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
})