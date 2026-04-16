import React, { useState } from 'react';
import { Button, Input } from '../../../shared/components';
import { useLoginForm } from '../hooks/useLoginForm';
import styles from './LoginForm.module.css';

const LoginForm: React.FC = () => {
  const { formData, fieldErrors, loading, error, handleChange, handleSubmit } = useLoginForm();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form onSubmit={handleSubmit} className={styles.form} noValidate>
      {error && (
        <div className={styles.errorAlert} role="alert">
          <span>⚠</span> {error}
        </div>
      )}
      <Input
        label="Email"
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="you@example.com"
        error={fieldErrors.email}
        autoComplete="email"
        leftIcon={<span>✉</span>}
      />
      <Input
        label="Password"
        type={showPassword ? 'text' : 'password'}
        name="password"
        value={formData.password}
        onChange={handleChange}
        placeholder="••••••••"
        error={fieldErrors.password}
        autoComplete="current-password"
        leftIcon={<span>🔒</span>}
        rightIcon={
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className={styles.passwordToggle}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? '👁' : '👁‍🗨'}
          </button>
        }
      />
      <Button
        type="submit"
        fullWidth
        size="lg"
        loading={loading}
        className={styles.submitButton}
      >
        Sign In
      </Button>
    </form>
  );
};

export default LoginForm;
