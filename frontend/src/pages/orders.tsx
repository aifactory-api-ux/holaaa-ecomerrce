import React from 'react';
import { tokens } from '../styles/tokens';

function OrdersPage() {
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
      <h1 style={styles.title}>Mis Pedidos</h1>
      <div>No tienes pedidos aún</div>
    </div>
  );
}

export default OrdersPage;