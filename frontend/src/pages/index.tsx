import React from 'react';
import { tokens } from '../styles/tokens';

function HomePage() {
  const styles: { [key: string]: React.CSSProperties } = {
    hero: {
      backgroundColor: tokens.colors.primary,
      color: tokens.colors.surface,
      padding: `${tokens.spacing[8]} ${tokens.spacing[6]}`,
      borderRadius: tokens.borderRadius.md,
      textAlign: 'center',
      marginBottom: tokens.spacing[8],
    },
    title: {
      fontSize: '3rem',
      fontWeight: tokens.typography.fontWeightBold,
      marginBottom: tokens.spacing[4],
    },
    subtitle: {
      fontSize: '1.25rem',
      opacity: 0.9,
      marginBottom: tokens.spacing[6],
    },
    section: {
      marginBottom: tokens.spacing[8],
    },
    sectionTitle: {
      fontSize: '1.5rem',
      fontWeight: tokens.typography.fontWeightBold,
      color: tokens.colors.primary,
      marginBottom: tokens.spacing[4],
    },
    features: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: tokens.spacing[6],
    },
    feature: {
      backgroundColor: tokens.colors.surface,
      padding: tokens.spacing[6],
      borderRadius: tokens.borderRadius.md,
      boxShadow: tokens.shadows.sm,
      textAlign: 'center',
    },
    featureIcon: {
      fontSize: '2.5rem',
      marginBottom: tokens.spacing[3],
    },
    featureTitle: {
      fontWeight: tokens.typography.fontWeightBold,
      marginBottom: tokens.spacing[2],
    },
    featureDesc: {
      fontSize: '0.875rem',
      color: tokens.colors.secondary,
    },
  };

  return (
    <div>
      <div style={styles.hero}>
        <h1 style={styles.title}>☕ Bienvenido a CoffeeShop</h1>
        <p style={styles.subtitle}>Los mejores granos de café del mundo, directamente a tu puerta</p>
        <a
          href="/products"
          style={{
            display: 'inline-block',
            padding: `${tokens.spacing[3]} ${tokens.spacing[6]}`,
            backgroundColor: tokens.colors.surface,
            color: tokens.colors.primary,
            borderRadius: tokens.borderRadius.md,
            fontWeight: tokens.typography.fontWeightBold,
            textDecoration: 'none',
          }}
        >
          Ver Productos
        </a>
      </div>

      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>¿Por qué elegirnos?</h2>
        <div style={styles.features}>
          <div style={styles.feature}>
            <div style={styles.featureIcon}>🌍</div>
            <h3 style={styles.featureTitle}>Origen Directo</h3>
            <p style={styles.featureDesc}>Café de las mejores regiones productoras del mundo</p>
          </div>
          <div style={styles.feature}>
            <div style={styles.featureIcon}>✨</div>
            <h3 style={styles.featureTitle}>Calidad Premium</h3>
            <p style={styles.featureDesc}>Selección rigurosa de los mejores granos</p>
          </div>
          <div style={styles.feature}>
            <div style={styles.featureIcon}>🚚</div>
            <h3 style={styles.featureTitle}>Envío Rápido</h3>
            <p style={styles.featureDesc}>Recibe tu café fresco en 24-48 horas</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;