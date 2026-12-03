import { render, screen, userEvent } from '@testing-library/react-native';

import { createMemoryKeyValueStorage } from '@/shared/lib/storage';
import { createQueryTestWrapper } from '@/shared/testing/createQueryTestWrapper';

import {
  CombustionReferenceRepositoryProvider,
  createCombustionReferenceRepository,
} from '../services/combustionReferenceRepository';
import { CombustionReferenceSettings } from './CombustionReferenceSettings';

describe('CombustionReferenceSettings', () => {
  it('saves the fuel price and the combustion car efficiency', async () => {
    const repository = createCombustionReferenceRepository(createMemoryKeyValueStorage());
    const wrapper = createQueryTestWrapper((children) => (
      <CombustionReferenceRepositoryProvider value={repository}>
        {children}
      </CombustionReferenceRepositoryProvider>
    ));
    await render(<CombustionReferenceSettings />, { wrapper });
    const user = userEvent.setup();

    await user.type(await screen.findByLabelText('Preço do combustível (R$/L)'), '6,29');
    await user.type(screen.getByLabelText('Consumo do carro a combustão (km/L)'), '10,5');
    await user.press(screen.getByRole('button', { name: 'Salvar' }));

    expect(await screen.findByText('Comparação salva.')).toBeOnTheScreen();
    expect(await repository.get()).toEqual({ fuelPriceCentsPerLiter: 629, kmPerLiter: 10.5 });
  });
});
