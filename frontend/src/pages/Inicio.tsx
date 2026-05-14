import React from 'react';
import { Layout } from '../components/Layout';
import { tokens } from '../styles/tokens';

function InicioPage() {
  const styles: { [key: string]: React.CSSProperties } = {
    hero: {
      backgroundColor: tokens.colors.primary,
      color: tokens.colors.surface,
      padding: `${tokens.spacing[8]} ${tokens.spacing[6]}`,
      borderRadius: tokens.borderRadius.md,
      textAlign: 'center',
    },
    title: {
      fontSize: '2.5rem',
      fontWeight: tokens.typography.fontWeightBold,
    },
    subtitle: {
      fontSize: '1.125rem',
      opacity: 0.9,
      marginTop: tokens.spacing[3],
    },
  };

  return (
    <Layout>
      <div style={styles.hero}>
        <h1 style={styles.title}>☕ CoffeeShop</h1>
        <p style={styles.subtitle}>Bienvenido a tu tienda de café favorita</p>
      </div>
    </Layout>
  );
}

export default InicioPage;