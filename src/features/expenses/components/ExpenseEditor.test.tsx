import { render, screen, userEvent } from '@testing-library/react-native';

import type { Expense } from '../domain/expense';
import { ExpenseEditor } from './ExpenseEditor';
import { setupExpenses } from './testUtils';

jest.mock('@/shared/lib/id', () => ({ createId: () => 'new-id' }));

const existing: Expense = {
  id: 'e1',
  vehicleId: 'v1',
  date: '2026-03-01',
  category: 'insurance',
  amountCents: 250000,
};

async function renderEditor(
  options: Parameters<typeof setupExpenses>[0] & { expenseId?: string } = {},
) {
  const { wrapper, expenseRepository } = await setupExpenses(options);
  const onDone = jest.fn();
  await render(<ExpenseEditor expenseId={options.expenseId} onDone={onDone} />, { wrapper });
  await screen.findByLabelText('Data');
  return { onDone, expenseRepository, user: userEvent.setup() };
}

describe('ExpenseEditor', () => {
  it('records a new expense', async () => {
    const { onDone, expenseRepository, user } = await renderEditor();

    await user.clear(screen.getByLabelText('Data'));
    await user.type(screen.getByLabelText('Data'), '15062026');
    await user.press(screen.getByRole('radio', { name: 'Pneus' }));
    await user.type(screen.getByLabelText('Valor (R$)'), '1.800');
    await user.type(screen.getByLabelText('Descrição'), 'Jogo de 4 pneus');
    await user.press(screen.getByRole('button', { name: 'Salvar' }));

    expect(await expenseRepository.list()).toEqual([
      {
        id: 'new-id',
        vehicleId: 'v1',
        date: '2026-06-15',
        category: 'tires',
        amountCents: 180000,
        description: 'Jogo de 4 pneus',
      },
    ]);
    expect(onDone).toHaveBeenCalled();
  });

  it('requires a positive amount', async () => {
    const { onDone, expenseRepository, user } = await renderEditor();

    await user.press(screen.getByRole('button', { name: 'Salvar' }));

    expect(await screen.findByText('Campo obrigatório')).toBeOnTheScreen();
    expect(await expenseRepository.list()).toEqual([]);
    expect(onDone).not.toHaveBeenCalled();
  });

  it('edits an existing expense, keeping its id', async () => {
    const { expenseRepository, user } = await renderEditor({
      expenses: [existing],
      expenseId: 'e1',
    });

    expect(screen.getByDisplayValue('2500,00')).toBeOnTheScreen();
    await user.clear(screen.getByLabelText('Valor (R$)'));
    await user.type(screen.getByLabelText('Valor (R$)'), '2.650,90');
    await user.press(screen.getByRole('button', { name: 'Salvar' }));

    expect(await expenseRepository.list()).toEqual([{ ...existing, amountCents: 265090 }]);
  });

  it('deletes an expense after confirmation', async () => {
    const { onDone, expenseRepository, user } = await renderEditor({
      expenses: [existing],
      expenseId: 'e1',
    });

    await user.press(screen.getByRole('button', { name: 'Excluir gasto' }));
    await user.press(screen.getByRole('button', { name: 'Confirmar exclusão' }));

    expect(await expenseRepository.list()).toEqual([]);
    expect(onDone).toHaveBeenCalled();
  });
});
