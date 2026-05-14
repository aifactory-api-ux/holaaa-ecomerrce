import React from 'react';
import { tokens } from '../../styles/tokens';

interface FooterProps {
  children?: React.ReactNode;
}

export function Footer({ children }: FooterProps) {
  const styles: { [key: string]: React.CSSProperties } = {
    footer: {
      backgroundColor: tokens.colors.primary,
      color: tokens.colors.surface,
      padding: `${tokens.spacing[6]} ${tokens.spacing[8]}`,
      textAlign: 'center',
      marginTop: 'auto',
    },
    text: {
      fontSize: '0.875rem',
      opacity: 0.9,
    },
  };

  return (
    <footer style={styles.footer}>
      <p style={styles.text}>© 2024 CoffeeShop. Todos los derechos reservados.</p>
      {children}
    </footer>
  );
}