import React from 'react';
import { CartItem } from '../types';
import { tokens } from '../styles/tokens';
import { BotonCtaPrimario } from './ui/BotonCtaPrimario';

interface CartProps {
  cart: CartItem[];
  onRemove: (productId: string) => void;
  onCheckout: () => void;
  loading: boolean;
}

export function Cart({ cart, onRemove, onCheckout, loading }: CartProps) {
  const styles: { [key: string]: React.CSSProperties } = {
    container: {
      padding: tokens.spacing[4],
    },
    item: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: tokens.spacing[3],
      backgroundColor: tokens.colors.surface,
      borderRadius: tokens.borderRadius.md,
      marginBottom: tokens.spacing[2],
    },
    info: {
      flex: 1,
    },
    quantity: {
      color: tokens.colors.secondary,
    },
    remove: {
      background: 'none',
      border: 'none',
      color: tokens.colors.error,
      cursor: 'pointer',
      fontSize: '0.875rem',
    },
    empty: {
      textAlign: 'center',
      padding: tokens.spacing[8],
      color: tokens.colors.secondary,
    },
    footer: {
      marginTop: tokens.spacing[4],
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
  };

  if (cart.length === 0) {
    return <div style={styles.empty}>Tu carrito está vacío</div>;
  }

  return (
    <div style={styles.container}>
      {cart.map((item) => (
        <div key={item.productId} style={styles.item}>
          <div style={styles.info}>
            <p>Producto: {item.productId}</p>
            <p style={styles.quantity}>Cantidad: {item.quantity}</p>
          </div>
          <button style={styles.remove} onClick={() => onRemove(item.productId)}>
            Eliminar
          </button>
        </div>
      ))}
      <div style={styles.footer}>
        <BotonCtaPrimario onClick={onCheckout} disabled={loading}>
          {loading ? 'Procesando...' : 'Finalizar compra'}
        </BotonCtaPrimario>
      </div>
    </div>
  );
}