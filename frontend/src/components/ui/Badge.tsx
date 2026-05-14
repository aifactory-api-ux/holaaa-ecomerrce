import React from 'react';
import { tokens } from '../../styles/tokens';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'error';
}

export function Badge({ children, variant = 'default' }: BadgeProps) {
  const colors = {
    default: { bg: tokens.colors.secondary, text: tokens.colors.text },
    success: { bg: tokens.colors.success, text: tokens.colors.surface },
    warning: { bg: tokens.colors.warning, text: tokens.colors.text },
    error: { bg: tokens.colors.error, text: tokens.colors.surface },
  };

  const styles: { [key: string]: React.CSSProperties } = {
    badge: {
      display: 'inline-block',
      padding: `${tokens.spacing[1]} ${tokens.spacing[2]}`,
      borderRadius: tokens.borderRadius.full,
      fontSize: '0.75rem',
      fontWeight: tokens.typography.fontWeightBold,
      backgroundColor: colors[variant].bg,
      color: colors[variant].text,
    },
  };

  return <span style={styles.badge}>{children}</span>;
}