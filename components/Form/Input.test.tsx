import { vi, it, expect, describe } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Input from './Input';
import type {
  FieldValues,
  UseFormRegister,
  UseFormRegisterReturn,
} from 'react-hook-form';

describe('Input component', () => {
  // We have to use a method signature that matches the register: UseFormRegister<T> in the component

  const mockRegister: UseFormRegister<FieldValues> = vi.fn(
    <TFieldName extends string>(
      name: TFieldName
    ): UseFormRegisterReturn<TFieldName> => ({
      name,
      onChange: vi.fn(),
      onBlur: vi.fn(),
      ref: vi.fn(),
    })
  );

  it('renders an input with label when label is provided', () => {
    render(<Input name="email" label="Email" register={mockRegister} />);
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
  });

  it('does not render a label when label is not provided', () => {
    render(<Input name="username" register={mockRegister} />);
    expect(screen.queryByLabelText(/username/i)).not.toBeInTheDocument();
  });

  it('renders an error message when error is provided', () => {
    render(<Input name="password" register={mockRegister} error="Required" />);
    expect(screen.getByText('Required')).toBeInTheDocument();
  });

  it('applies error styling when error is present', () => {
    render(<Input name="password" register={mockRegister} error="Invalid" />);
    const input = screen.getByRole('textbox');
    expect(input.className).toMatch(/border-red-500/);
  });

  it('correctly spreads type and placeholder props', () => {
    render(
      <Input
        name="email"
        label="Email"
        register={mockRegister}
        type="email"
        placeholder="Enter email"
      />
    );
    const input = screen.getByPlaceholderText('Enter email');
    expect(input).toHaveAttribute('type', 'email');
  });

  it('calls register with the correct name', () => {
    render(<Input name="customName" register={mockRegister} />);
    expect(mockRegister).toHaveBeenCalledWith('customName');
  });

  it('accepts user input', async () => {
    const user = userEvent.setup();
    render(
      <Input name="firstName" label="First Name" register={mockRegister} />
    );
    const input = screen.getByLabelText('First Name');
    await user.type(input, 'John');
    expect(input).toHaveValue('John');
  });
});
