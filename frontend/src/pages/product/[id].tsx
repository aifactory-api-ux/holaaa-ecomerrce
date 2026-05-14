import React from 'react';
import { tokens } from '../styles/tokens';

function ProductDetailPage() {
  const styles: { [key: string]: React.CSSProperties } = {
    container: {
      padding: tokens.spacing[6],
    },
    loading: {
      textAlign: 'center',
      padding: tokens.spacing[8],
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.loading}>Cargando detalle del producto...</div>
    </div>
  );
}

export default ProductDetailPage;