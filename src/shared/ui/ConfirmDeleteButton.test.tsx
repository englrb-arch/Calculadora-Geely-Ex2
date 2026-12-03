import { render, screen, userEvent } from '@testing-library/react-native';

import { ConfirmDeleteButton } from './ConfirmDeleteButton';

describe('ConfirmDeleteButton', () => {
  it('deletes only after the second tap', async () => {
    const onConfirm = jest.fn();
    await render(
      <ConfirmDeleteButton
        label="Excluir"
        confirmLabel="Confirmar exclusão"
        onConfirm={onConfirm}
      />,
    );
    const user = userEvent.setup();

    await user.press(screen.getByRole('button', { name: 'Excluir' }));
    expect(onConfirm).not.toHaveBeenCalled();
    await user.press(screen.getByRole('button', { name: 'Confirmar exclusão' }));

    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  it('can be cancelled', async () => {
    const onConfirm = jest.fn();
    await render(
      <ConfirmDeleteButton
        label="Excluir"
        confirmLabel="Confirmar exclusão"
        onConfirm={onConfirm}
      />,
    );
    const user = userEvent.setup();

    await user.press(screen.getByRole('button', { name: 'Excluir' }));
    await user.press(screen.getByRole('button', { name: 'Cancelar' }));

    expect(screen.getByRole('button', { name: 'Excluir' })).toBeOnTheScreen();
    expect(onConfirm).not.toHaveBeenCalled();
  });
});
