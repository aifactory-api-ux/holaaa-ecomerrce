import React from 'react';
import { tokens } from '../styles/tokens';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const styles: { [key: string]: React.CSSProperties } = {
    container: {
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: tokens.colors.background,
    },
    main: {
      flex: 1,
      padding: tokens.spacing[6],
      maxWidth: '1200px',
      margin: '0 auto',
      width: '100%',
    },
  };

  return (
    <div style={styles.container}>
      <main style={styles.main}>{children}</main>
    </div>
  );
}