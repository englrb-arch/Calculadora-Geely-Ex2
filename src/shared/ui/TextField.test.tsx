import { render, screen, userEvent } from '@testing-library/react-native';

import { TextField } from './TextField';

describe('TextField', () => {
  it('is found by its label and reports typed text', async () => {
    const onChangeText = jest.fn();
    await render(<TextField label="Energia (kWh)" onChangeText={onChangeText} />);

    await userEvent.setup().type(screen.getByLabelText('Energia (kWh)'), '30');

    expect(onChangeText).toHaveBeenLastCalledWith('30');
  });

  it('shows the hint when there is no error', async () => {
    await render(<TextField label="Odômetro" hint="Em km" />);

    expect(screen.getByText('Em km')).toBeOnTheScreen();
  });

  it('shows the error instead of the hint', async () => {
    await render(<TextField label="Odômetro" hint="Em km" error="Informe o odômetro" />);

    expect(screen.getByText('Informe o odômetro')).toBeOnTheScreen();
    expect(screen.queryByText('Em km')).not.toBeOnTheScreen();
  });
});
