import type { Expense } from './expense';
import { expensesToCsvRows } from './expenseCsv';

const headers = {
  date: 'Data',
  category: 'Categoria',
  amount: 'Valor (R$)',
  description: 'Descrição',
};
const categoryLabel = (category: string) =>
  ({ insurance: 'Seguro', tires: 'Pneus' })[category] ?? category;

const expenses: Expense[] = [
  { id: 'e2', vehicleId: 'v1', date: '2026-06-15', category: 'tires', amountCents: 180000 },
  {
    id: 'e1',
    vehicleId: 'v1',
    date: '2026-03-01',
    category: 'insurance',
    amountCents: 250000,
    description: 'Seguro; anual',
  },
];

describe('expensesToCsvRows', () => {
  it('writes a header and one row per expense, oldest first', () => {
    expect(expensesToCsvRows(expenses, { headers, categoryLabel })).toEqual([
      ['Data', 'Categoria', 'Valor (R$)', 'Descrição'],
      ['01/03/2026', 'Seguro', '2500,00', 'Seguro; anual'],
      ['15/06/2026', 'Pneus', '1800,00', ''],
    ]);
  });
});
