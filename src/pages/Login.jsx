import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import FormCard from '../components/ui/FormCard';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import FormDivider from '../components/ui/FormDivider';
import SocialButton from '../components/ui/SocialButton';

function Login() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { login, loginWithGoogle, isLoading, error, clearError } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!email) {
      newErrors.email = t('emailRequired');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = t('emailInvalid');
    }

    if (!password) {
      newErrors.password = t('passwordRequired');
    } else if (password.length < 6) {
      newErrors.password = t('passwordMinLength');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearError();

    if (!validate()) return;

    try {
      await login(email, password);
      navigate('/');
    } catch {
      // Error is handled in useAuth
    }
  };

  const handleGoogleLogin = () => {
    loginWithGoogle();
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-12">
      <FormCard title={t('loginTitle')} subtitle={t('loginSubtitle')}>
        {/* Google Login */}
        <SocialButton provider="google" onClick={handleGoogleLogin} disabled={isLoading}>
          {t('loginWithGoogle')}
        </SocialButton>

        <FormDivider text={t('or')} />

        {/* API Error */}
        {error && (
          <div className="mb-4 p-3 bg-error/10 border border-error rounded-md text-error text-sm">
            {error}
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit}>
          <Input
            label={t('email')}
            type="email"
            placeholder={t('emailPlaceholder')}
            value={email}
            onChange={setEmail}
            error={errors.email}
            icon={Mail}
            required
            disabled={isLoading}
          />

          <Input
            label={t('password')}
            type="password"
            placeholder={t('passwordPlaceholder')}
            value={password}
            onChange={setPassword}
            error={errors.password}
            icon={Lock}
            showToggle
            required
            disabled={isLoading}
          />

          <Button
            type="submit"
            variant="primary"
            className="w-full mt-2"
            disabled={isLoading}
          >
            {isLoading ? t('loggingIn') : t('login')}
          </Button>
        </form>

        {/* Register Link */}
        <p className="mt-6 text-center text-muted text-sm">
          {t('noAccount')}{' '}
          <Link to="/register" className="text-primary hover:underline font-medium">
            {t('register')}
          </Link>
        </p>
      </FormCard>
    </div>
  );
}

export default Login;
