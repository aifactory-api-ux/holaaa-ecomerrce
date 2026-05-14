import React from 'react';
import { tokens } from '../styles/tokens';

function LoginPage() {
  const styles: { [key: string]: React.CSSProperties } = {
    container: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: tokens.colors.background,
    },
  };

  return (
    <div style={styles.container}>
      <div>Login page - Use AuthForm component</div>
    </div>
  );
}

export default LoginPage;