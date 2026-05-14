import React, { useEffect } from 'react';
import { tokens } from '../styles/tokens';

function ProductsPage() {
  const styles: { [key: string]: React.CSSProperties } = {
    container: {
      padding: tokens.spacing[6],
    },
    header: {
      marginBottom: tokens.spacing[6],
    },
    title: {
      fontSize: '2rem',
      fontWeight: tokens.typography.fontWeightBold,
      color: tokens.colors.primary,
    },
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
      gap: tokens.spacing[6],
    },
    loading: {
      textAlign: 'center',
      padding: tokens.spacing[8],
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Nuestros Productos</h1>
      </div>
      <div style={styles.loading}>Cargando productos...</div>
    </div>
  );
}

export default ProductsPage;