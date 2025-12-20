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
})