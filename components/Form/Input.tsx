import type { FieldValues, Path, UseFormRegister } from 'react-hook-form';

interface InputProps<
  T extends FieldValues = FieldValues,
> extends React.InputHTMLAttributes<HTMLInputElement> {
  name: Path<T>;
  register: UseFormRegister<T>;
  label?: string;
  error?: string;
}

export default function Input<T extends FieldValues = FieldValues>({
  name,
  register,
  label,
  error,
  ...props
}: InputProps<T>) {
  return (
    <div className="space-y-xs">
      {label && (
        <label
          htmlFor={name}
          className="block text-sm font-bold text-charcoal-blue dark:text-gray-300"
        >
          {label}
        </label>
      )}

      <input
        id={name}
        {...register(name)}
        {...props}
        aria-describedby={error ? `${name}-error` : undefined}
        className={`w-full px-sm py-xs bg-white dark:bg-gray-700 text-gray-text dark:text-white border border-gray-input dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-nology-purple ${
          error ? 'border-red-500 focus:ring-red-500' : ''
        }`}
      />

      {error && (
        <p id={`${name}-error`} role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
