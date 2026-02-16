import type { FieldValues, UseFormReturn } from 'react-hook-form';
import Input from './Input';

interface FormProps<T extends FieldValues> {
  methods: UseFormReturn<T>;
  onSubmit: (data: T) => void;
  children: React.ReactNode;
  className?: string;
}

function Form<T extends FieldValues>({
  methods,
  onSubmit,
  children,
  className = 'space-y-md',
}: FormProps<T>) {
  return (
    <form className={className} onSubmit={methods.handleSubmit(onSubmit)}>
      {children}
    </form>
  );
}

Form.Input = Input;

export default Form;
