import React from 'react';
import { Layout } from '../components/Layout';
import { tokens } from '../styles/tokens';

function CarritoDeComprasPage() {
  const styles: { [key: string]: React.CSSProperties } = {
    title: {
      fontSize: '2rem',
      fontWeight: tokens.typography.fontWeightBold,
      color: tokens.colors.primary,
    },
  };

  return (
    <Layout>
      <h1 style={styles.title}>Carrito de Compras</h1>
      <p>Tu carrito está vacío.</p>
    </Layout>
  );
}

export default CarritoDeComprasPage;