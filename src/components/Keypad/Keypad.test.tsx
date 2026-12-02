import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import { Keypad } from '.';

function renderKeypad(canBackspace = true) {
  const onBackspace = vi.fn();
  const onDigit = vi.fn();
  const onSkip = vi.fn();

  render(
    <Keypad
      canBackspace={canBackspace}
      onBackspace={onBackspace}
      onDigit={onDigit}
      onSkip={onSkip}
    />,
  );

  return { onBackspace, onDigit, onSkip };
}

describe('Keypad component', () => {
  it('renders every key', () => {
    renderKeypad();

    expect(screen.getAllByRole('button')).toHaveLength(12);
    expect(
      screen.getByRole('button', { name: 'Delete last digit' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Skip equation' }),
    ).toBeInTheDocument();
  });

  it('calls the matching handler for each key', async () => {
    const user = userEvent.setup();
    const { onBackspace, onDigit, onSkip } = renderKeypad();

    await user.click(screen.getByRole('button', { name: '7' }));
    await user.click(screen.getByRole('button', { name: '0' }));
    await user.click(screen.getByRole('button', { name: 'Delete last digit' }));
    await user.click(screen.getByRole('button', { name: 'Skip equation' }));

    expect(onDigit).toHaveBeenNthCalledWith(1, '7');
    expect(onDigit).toHaveBeenNthCalledWith(2, '0');
    expect(onBackspace).toHaveBeenCalledTimes(1);
    expect(onSkip).toHaveBeenCalledTimes(1);
  });

  it('disables backspace when there is nothing to delete', async () => {
    const user = userEvent.setup();
    const { onBackspace } = renderKeypad(false);

    const backspace = screen.getByRole('button', {
      name: 'Delete last digit',
    });

    expect(backspace).toBeDisabled();

    await user.click(backspace);

    expect(onBackspace).not.toHaveBeenCalled();
  });
});
