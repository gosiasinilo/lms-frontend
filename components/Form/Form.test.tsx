import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useForm } from 'react-hook-form';
import { describe, expect, it, vi } from 'vitest';
import Form from './Form';

type FormValues = { email: string };

// We need a wrapper component because useForm is a hook and can **only** be called inside a component
const FormWrapper = ({
  onSubmit = vi.fn(),
  className,
}: {
  className?: string;
  onSubmit?: () => void;
}) => {
  const methods = useForm<FormValues>({ defaultValues: { email: '' } });

  return (
    <Form methods={methods} onSubmit={onSubmit} className={className}>
      <Form.Input
        name="email"
        label="Email"
        register={methods.register}
        placeholder="Enter your email"
      />
      <button type="submit">Submit</button>
    </Form>
  );
};

describe('Form component', () => {
  it('renders with default className', () => {
    render(<FormWrapper />);

    const form = document.querySelector('form')!;
    expect(form).toHaveClass('space-y-md');
  });

  it('renders children inside the form', () => {
    render(<FormWrapper />);

    expect(screen.getByLabelText('Email')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /submit/i })).toBeInTheDocument();
  });

  it('calls onSubmit with form data when submitted', async () => {
    const onSubmit = vi.fn();
    // passing the named onSubmit through so we can keep track of it
    render(<FormWrapper onSubmit={onSubmit} />);

    const input = screen.getByPlaceholderText('Enter your email');
    const button = screen.getByRole('button', { name: /submit/i });
    const user = userEvent.setup();

    await user.type(input, 'test@example.com');
    await user.click(button);

    expect(onSubmit).toHaveBeenCalledWith(
      { email: 'test@example.com' },
      expect.any(Object)
    );
  });

  it('allows overriding className', () => {
    render(<FormWrapper className="custom-class" />);

    const form = document.querySelector('form')!;
    expect(form).toHaveClass('custom-class');
  });
});
