import React from 'react';
import { tokens } from '../../styles/tokens';

interface NavbarPrincipalProps {
  children?: React.ReactNode;
}

export function NavbarPrincipal({ children }: NavbarPrincipalProps) {
  const styles: { [key: string]: React.CSSProperties } = {
    navbar: {
      backgroundColor: tokens.colors.surface,
      padding: `${tokens.spacing[4]} ${tokens.spacing[6]}`,
      boxShadow: tokens.shadows.sm,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    logo: {
      fontSize: '1.5rem',
      fontWeight: tokens.typography.fontWeightBold,
      color: tokens.colors.primary,
    },
    nav: {
      display: 'flex',
      gap: tokens.spacing[4],
    },
    link: {
      color: tokens.colors.text,
      fontWeight: tokens.typography.fontWeightRegular,
    },
    actions: {
      display: 'flex',
      gap: tokens.spacing[3],
      alignItems: 'center',
    },
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.logo}>☕ CoffeeShop</div>
      <div style={styles.nav}>
        <a href="/" style={styles.link}>Inicio</a>
        <a href="/products" style={styles.link}>Productos</a>
        <a href="/cart" style={styles.link}>Carrito</a>
        <a href="/orders" style={styles.link}>Pedidos</a>
      </div>
      <div style={styles.actions}>{children}</div>
    </nav>
  );
}