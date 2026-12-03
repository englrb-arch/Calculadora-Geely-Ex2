import { render, screen, userEvent } from '@testing-library/react-native';

import { ChoiceChips } from './ChoiceChips';

const options = [
  { value: 'home', label: 'Casa' },
  { value: 'public', label: 'Posto' },
] as const;

describe('ChoiceChips', () => {
  it('marks the selected option as checked', async () => {
    await render(<ChoiceChips label="Local" options={options} value="home" onChange={jest.fn()} />);

    expect(screen.getByRole('radio', { name: 'Casa' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'Posto' })).not.toBeChecked();
  });

  it('reports the option the user picks', async () => {
    const onChange = jest.fn();
    await render(<ChoiceChips label="Local" options={options} value="home" onChange={onChange} />);

    await userEvent.setup().press(screen.getByRole('radio', { name: 'Posto' }));

    expect(onChange).toHaveBeenCalledWith('public');
  });
});
