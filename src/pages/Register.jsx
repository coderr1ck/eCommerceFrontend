import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, User } from 'lucide-react';
import { register } from '../services/api';
import FormCard from '../components/ui/FormCard';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import FormDivider from '../components/ui/FormDivider';
import SocialButton from '../components/ui/SocialButton';
import { useAuth } from '../context/AuthContext';

function Register() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { loginWithGoogle } = useAuth();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const validate = () => {
    const newErrors = {};

    if (!username) {
      newErrors.username = t('usernameRequired');
    } else if (username.length < 3) {
      newErrors.username = t('usernameMinLength');
    }

    if (!email) {
      newErrors.email = t('emailRequired');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = t('emailInvalid');
    }

    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@#$!%*?&]{8,}$/;

    if (!password) {
      newErrors.password = t('passwordRequired');
    } else if (password.length < 8) {
      newErrors.password = t('passwordMinLength');
    } else if (!passwordRegex.test(password)) {
      newErrors.password = t('passwordInvalidPattern');
    }


    if (!confirmPassword) {
      newErrors.confirmPassword = t('confirmPasswordRequired');
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = t('passwordsMismatch');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError(null);

    if (!validate()) return;

    try {
      setIsLoading(true);
      await register({
        username,
        email,
        password,
        confirmPassword,
      });
      navigate('/login');
    } catch (err) {
      const message = err.response?.data?.message || t('registrationFailed');
      setApiError(message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    loginWithGoogle();
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-12">
      <FormCard title={t('registerTitle')} subtitle={t('registerSubtitle')}>
        {/* Google Register */}
        <SocialButton provider="google" onClick={handleGoogleLogin} disabled={isLoading}>
          {t('registerWithGoogle')}
        </SocialButton>

        <FormDivider text={t('or')} />

        {/* API Error */}
        {apiError && (
          <div className="mb-4 p-3 bg-error/10 border border-error rounded-md text-error text-sm">
            {apiError}
          </div>
        )}

        {/* Register Form */}
        <form onSubmit={handleSubmit}>
          <Input
            label={t('username')}
            type="text"
            placeholder={t('usernamePlaceholder')}
            value={username}
            onChange={setUsername}
            error={errors.username}
            icon={User}
            required
            disabled={isLoading}
          />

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

          <Input
            label={t('confirmPassword')}
            type="password"
            placeholder={t('confirmPasswordPlaceholder')}
            value={confirmPassword}
            onChange={setConfirmPassword}
            error={errors.confirmPassword}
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
            {isLoading ? t('registering') : t('register')}
          </Button>
        </form>

        {/* Login Link */}
        <p className="mt-6 text-center text-muted text-sm">
          {t('haveAccount')}{' '}
          <Link to="/login" className="text-primary hover:underline font-medium">
            {t('login')}
          </Link>
        </p>
      </FormCard>
    </div>
  );
}

export default Register;
