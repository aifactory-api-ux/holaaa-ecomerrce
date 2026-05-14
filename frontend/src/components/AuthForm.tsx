import React, { useState } from 'react';
import { tokens } from '../styles/tokens';
import { InputDeFormulario } from './ui/InputDeFormulario';
import { BotonCtaPrimario } from './ui/BotonCtaPrimario';

interface AuthFormProps {
  onSubmit: (data: { email: string; password: string; name?: string }) => void;
  loading: boolean;
  error: string | null;
  mode: 'login' | 'register';
}

export function AuthForm({ onSubmit, loading, error, mode }: AuthFormProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const styles: { [key: string]: React.CSSProperties } = {
    form: {
      maxWidth: '400px',
      margin: '0 auto',
      padding: tokens.spacing[6],
      backgroundColor: tokens.colors.surface,
      borderRadius: tokens.borderRadius.md,
      boxShadow: tokens.shadows.md,
    },
    title: {
      textAlign: 'center',
      marginBottom: tokens.spacing[6],
      color: tokens.colors.primary,
      fontWeight: tokens.typography.fontWeightBold,
    },
    error: {
      color: tokens.colors.error,
      textAlign: 'center',
      marginBottom: tokens.spacing[3],
      fontSize: '0.875rem',
    },
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ email, password, ...(mode === 'register' && { name }) });
  };

  return (
    <form style={styles.form} onSubmit={handleSubmit}>
      <h2 style={styles.title}>{mode === 'login' ? 'Iniciar Sesión' : 'Registrarse'}</h2>
      {error && <p style={styles.error}>{error}</p>}
      {mode === 'register' && (
        <InputDeFormulario
          label="Nombre"
          placeholder="Tu nombre"
          value={name}
          onChange={setName}
        />
      )}
      <InputDeFormulario
        type="email"
        label="Email"
        placeholder="tu@email.com"
        value={email}
        onChange={setEmail}
      />
      <InputDeFormulario
        type="password"
        label="Contraseña"
        placeholder="Tu contraseña"
        value={password}
        onChange={setPassword}
      />
      <BotonCtaPrimario type="submit" disabled={loading}>
        {loading ? 'Cargando...' : mode === 'login' ? 'Entrar' : 'Registrarse'}
      </BotonCtaPrimario>
    </form>
  );
}