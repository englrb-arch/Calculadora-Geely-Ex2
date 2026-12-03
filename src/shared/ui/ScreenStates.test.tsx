import { render, screen, userEvent } from '@testing-library/react-native';

import { ErrorState, LoadingState } from './ScreenStates';

describe('LoadingState', () => {
  it('announces that content is loading', async () => {
    await render(<LoadingState />);

    expect(screen.getByLabelText('Carregando')).toBeOnTheScreen();
  });
});

describe('ErrorState', () => {
  it('explains the problem and lets the user retry', async () => {
    const onRetry = jest.fn();
    await render(<ErrorState onRetry={onRetry} />);

    expect(screen.getByRole('header', { name: 'Algo deu errado' })).toBeOnTheScreen();
    await userEvent.setup().press(screen.getByRole('button', { name: 'Tentar novamente' }));

    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it('accepts a custom message and hides retry when not possible', async () => {
    await render(<ErrorState message="Não foi possível ler seus dados." />);

    expect(screen.getByText('Não foi possível ler seus dados.')).toBeOnTheScreen();
    expect(screen.queryByRole('button')).not.toBeOnTheScreen();
  });
});
