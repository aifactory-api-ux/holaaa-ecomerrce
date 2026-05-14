import React from 'react';
import { tokens } from '../../styles/tokens';

interface InputDeFormularioProps {
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  label?: string;
  error?: string;
  name?: string;
}

export function InputDeFormulario({
  type = 'text',
  placeholder,
  value,
  onChange,
  label,
  error,
  name,
}: InputDeFormularioProps) {
  const styles: { [key: string]: React.CSSProperties } = {
    container: {
      display: 'flex',
      flexDirection: 'column',
      gap: tokens.spacing[1],
      marginBottom: tokens.spacing[4],
    },
    label: {
      fontSize: '0.875rem',
      fontWeight: tokens.typography.fontWeightBold,
      color: tokens.colors.text,
    },
    input: {
      padding: `${tokens.spacing[3]} ${tokens.spacing[4]}`,
      borderRadius: tokens.borderRadius.md,
      border: `1px solid ${error ? tokens.colors.error : tokens.colors.secondary}`,
      fontSize: '1rem',
      fontFamily: 'inherit',
      outline: 'none',
      transition: 'border-color 0.2s ease',
    },
    error: {
      fontSize: '0.75rem',
      color: tokens.colors.error,
    },
  };

  return (
    <div style={styles.container}>
      {label && <label style={styles.label}>{label}</label>}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        name={name}
        style={styles.input}
      />
      {error && <span style={styles.error}>{error}</span>}
    </div>
  );
}