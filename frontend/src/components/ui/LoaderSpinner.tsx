import React from 'react';
import { tokens } from '../../styles/tokens';

interface LoaderSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
}

export function LoaderSpinner({ size = 'md' }: LoaderSpinnerProps) {
  const sizes = {
    sm: '20px',
    md: '40px',
    lg: '60px',
  };

  const styles: { [key: string]: React.CSSProperties } = {
    container: {
      display: 'inline-block',
      width: sizes[size],
      height: sizes[size],
      border: `3px solid ${tokens.colors.secondary}`,
      borderTopColor: tokens.colors.primary,
      borderRadius: '50%',
      animation: 'spin 1s linear infinite',
    },
  };

  return (
    <>
      <style>
        {`@keyframes spin { to { transform: rotate(360deg); } }`}
      </style>
      <div style={styles.container} />
    </>
  );
}