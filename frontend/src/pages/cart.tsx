import React from 'react';
import { tokens } from '../styles/tokens';

function CartPage() {
  const styles: { [key: string]: React.CSSProperties } = {
    container: {
      padding: tokens.spacing[6],
    },
    title: {
      fontSize: '2rem',
      fontWeight: tokens.typography.fontWeightBold,
      color: tokens.colors.primary,
      marginBottom: tokens.spacing[6],
    },
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Carrito de Compras</h1>
      <div>Tu carrito está vacío</div>
    </div>
  );
}

export default CartPage;