import React from 'react';
import { tokens } from '../../styles/tokens';

interface BotonSecundarioProps {
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export function BotonSecundario({ children, onClick, type = 'button', disabled }: BotonSecundarioProps) {
  const styles: { [key: string]: React.CSSProperties } = {
    button: {
      backgroundColor: 'transparent',
      color: tokens.colors.primary,
      padding: `${tokens.spacing[3]} ${tokens.spacing[6]}`,
      borderRadius: tokens.borderRadius.md,
      fontWeight: tokens.typography.fontWeightBold,
      border: `2px solid ${tokens.colors.primary}`,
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