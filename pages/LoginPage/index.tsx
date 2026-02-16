import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { schema, type LoginFormData } from './validation';
import { useAuth } from '../../context/auth/use-auth';
import Paper from '../../components/Paper';
import Form from '../../components/Form/Form';
import Logo from '../../assets/nology-Logo-RGB-02-800x800.png';
import Button from '../../components/Button/Button';

export default function LoginPage() {
  const methods = useForm<LoginFormData>({
    resolver: zodResolver(schema),
  });

  const {
    formState: { errors },
    register,
  } = methods;
  const [loginError, setLoginError] = useState<string | null>(null);
  const { login } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const from = location.state?.from?.pathname || '/';

  const onSubmit = async (data: LoginFormData) => {
    try {
      await login(data.email, data.password);
      navigate(from, { replace: true });
    } catch (err) {
      setLoginError('Invalid email or password.');
    }
  };

  return (
    <div className="w-full max-w-sm flex flex-col items-center gap-xl">
      <img src={Logo} alt="Nology logo" className="w-[100px] h-auto" />
      <Paper className="w-full max-w-md space-y-md">
        <h2 className="text-2xl font-bold text-center text-charcoal-blue dark:text-white">
          Login
        </h2>
        {loginError && (
          <div className="text-red-600 bg-red-100 dark:bg-red-900 dark:text-red-300 px-sm py-xs rounded-md text-sm">
            {loginError}
          </div>
        )}

        <Form methods={methods} onSubmit={onSubmit}>
          <Form.Input
            type="email"
            placeholder="Enter Email"
            label="Email"
            register={register}
            name="email"
            error={errors.email?.message}
          />
          <Form.Input
            type="password"
            placeholder="Enter Password"
            label="Password"
            register={register}
            name="password"
            error={errors.password?.message}
          />
          <Button type="submit">Login</Button>
        </Form>
      </Paper>
    </div>
  );
}
