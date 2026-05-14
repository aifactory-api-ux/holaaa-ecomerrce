import React from 'react';
import { Layout } from '../components/Layout';
import { tokens } from '../styles/tokens';

function DetalleDeProductoPage() {
  const styles: { [key: string]: React.CSSProperties } = {
    title: {
      fontSize: '2rem',
      fontWeight: tokens.typography.fontWeightBold,
      color: tokens.colors.primary,
    },
  };

  return (
    <Layout>
      <h1 style={styles.title}>Detalle de Producto</h1>
      <p>Información detallada del producto seleccionado.</p>
    </Layout>
  );
}

export default DetalleDeProductoPage;