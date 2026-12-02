import { render, screen } from '@testing-library/react-native';

import { EmptyState } from './EmptyState';

describe('EmptyState', () => {
  it('shows the title as a header and the message', async () => {
    await render(<EmptyState title="Nada aqui" message="Adicione o primeiro item." />);

    expect(screen.getByRole('header', { name: 'Nada aqui' })).toBeOnTheScreen();
    expect(screen.getByText('Adicione o primeiro item.')).toBeOnTheScreen();
  });
});
