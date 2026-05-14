import React from 'react';
import { tokens } from '../../styles/tokens';

interface BotonCtaPrimarioProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export function BotonCtaPrimario({ children, onClick, type = 'button', disabled }: BotonCtaPrimarioProps) {
  const styles: { [key: string]: React.CSSProperties } = {
    button: {
      backgroundColor: disabled ? tokens.colors.secondary : tokens.colors.primary,
      color: tokens.colors.surface,
      padding: `${tokens.spacing[3]} ${tokens.spacing[6]}`,
      borderRadius: tokens.borderRadius.md,
      fontWeight: tokens.typography.fontWeightBold,
      border: 'none',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.6 : 1,
      transition: 'all 0.2s ease',
    },
  };

  return (
    <button style={styles.button} onClick={onClick} type={type} disabled={disabled}>
      {children}
    </button>
  );
}