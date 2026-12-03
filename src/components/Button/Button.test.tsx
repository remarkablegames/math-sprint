import { fireEvent, render, screen } from '@testing-library/react';
import { focus } from 'websfx';

import { Button } from '.';

vi.mock('websfx', () => ({
  focus: vi.fn(),
}));

describe('Button', () => {
  it('renders children', () => {
    render(<Button>Click me</Button>);

    expect(
      screen.getByRole('button', { name: 'Click me' }),
    ).toBeInTheDocument();
  });

  it('plays focus sound on hover', () => {
    render(<Button>Click me</Button>);

    fireEvent.mouseEnter(screen.getByRole('button'));

    expect(vi.mocked(focus)).toHaveBeenCalledTimes(1);
  });

  it('calls onClick on click', () => {
    const onClick = vi.fn();

    render(<Button onClick={onClick}>Click me</Button>);

    fireEvent.click(screen.getByRole('button', { name: 'Click me' }));

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('passes through className, disabled, and type', () => {
    render(
      <Button className="custom-class" disabled aria-label="Submit">
        Submit
      </Button>,
    );

    const button = screen.getByRole('button', { name: 'Submit' });
    expect(button).toHaveClass('custom-class');
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('type', 'button');
  });

  it('does not throw when onClick is not provided', () => {
    render(<Button>Click me</Button>);

    fireEvent.click(screen.getByRole('button', { name: 'Click me' }));
  });
});
