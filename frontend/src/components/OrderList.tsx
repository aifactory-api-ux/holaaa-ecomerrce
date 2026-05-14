import React from 'react';
import { Order } from '../types';
import { tokens } from '../styles/tokens';
import { Badge } from './ui/Badge';

interface OrderListProps {
  orders: Order[];
}

export function OrderList({ orders }: OrderListProps) {
  const getStatusVariant = (status: Order['status']) => {
    const variants: Record<Order['status'], 'default' | 'success' | 'warning' | 'error'> = {
      pending: 'warning',
      paid: 'success',
      shipped: 'default',
      delivered: 'success',
      cancelled: 'error',
    };
    return variants[status];
  };

  const styles: { [key: string]: React.CSSProperties } = {
    container: {
      display: 'flex',
      flexDirection: 'column',
      gap: tokens.spacing[3],
    },
    order: {
      backgroundColor: tokens.colors.surface,
      borderRadius: tokens.borderRadius.md,
      padding: tokens.spacing[4],
      boxShadow: tokens.shadows.sm,
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: tokens.spacing[3],
    },
    id: {
      fontWeight: tokens.typography.fontWeightBold,
      fontSize: '0.875rem',
    },
    items: {
      fontSize: '0.875rem',
      color: tokens.colors.secondary,
      marginBottom: tokens.spacing[2],
    },
    total: {
      fontSize: '1.125rem',
      fontWeight: tokens.typography.fontWeightBold,
      color: tokens.colors.primary,
    },
    date: {
      fontSize: '0.75rem',
      color: tokens.colors.secondary,
      marginTop: tokens.spacing[2],
    },
  };

  if (orders.length === 0) {
    return <div style={{ textAlign: 'center', padding: tokens.spacing[8] }}>No tienes pedidos aún</div>;
  }

  return (
    <div style={styles.container}>
      {orders.map((order) => (
        <div key={order.id} style={styles.order}>
          <div style={styles.header}>
            <span style={styles.id}>Pedido #{order.id}</span>
            <Badge variant={getStatusVariant(order.status)}>{order.status}</Badge>
          </div>
          <p style={styles.items}>
            {order.items.map((item) => `${item.productId} x${item.quantity}`).join(', ')}
          </p>
          <p style={styles.total}>Total: ${order.total.toFixed(2)}</p>
          <p style={styles.date}>Fecha: {new Date(order.createdAt).toLocaleDateString()}</p>
        </div>
      ))}
    </div>
  );
}