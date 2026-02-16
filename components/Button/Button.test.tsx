import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import Button from './Button';
import userEvent from '@testing-library/user-event';

describe('Button component', () => {
  it('renders children text', () => {
    render(<Button>Click me</Button>);
    expect(
      screen.getByRole('button', { name: /click me/i })
    ).toBeInTheDocument();
  });

  it('applies default variant classes (primary)', () => {
    render(<Button>Primary Button</Button>);
    const button = screen.getByRole('button');
    expect(button.className).toMatch(/bg-nology-purple/);
  });

  it('applies secondary variant classes', () => {
    render(<Button variant="secondary">Secondary</Button>);
    const button = screen.getByRole('button');
    expect(button.className).toMatch(/bg-gray-300/);
  });

  it('applies danger variant classes', () => {
    render(<Button variant="danger">Danger</Button>);
    const button = screen.getByRole('button');
    expect(button.className).toMatch(/bg-red-400/);
  });

  it('merges additional className with default classes', () => {
    render(<Button className="custom-class">With Extra Class</Button>);
    const button = screen.getByRole('button');
    expect(button.className).toMatch(/custom-class/);
    expect(button.className).toMatch(/bg-nology-purple/);
  });

  it('spreads extra props (like disabled)', () => {
    render(<Button disabled>Disabled</Button>);
    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
  });

  it('calls onClick when clicked', async () => {
    const handleClick = vi.fn();
    const user = userEvent.setup();
    render(<Button onClick={handleClick}>Click me</Button>);
    await user.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
