import React from 'react';
import { Layout } from '../components/Layout';
import { tokens } from '../styles/tokens';

function CatalogoDeProductosPage() {
  const styles: { [key: string]: React.CSSProperties } = {
    title: {
      fontSize: '2rem',
      fontWeight: tokens.typography.fontWeightBold,
      color: tokens.colors.primary,
      marginBottom: tokens.spacing[6],
    },
  };

  return (
    <Layout>
      <h1 style={styles.title}>Catálogo de Productos</h1>
      <p>Explora nuestra selección de café de alta calidad.</p>
    </Layout>
  );
}

export default CatalogoDeProductosPage;