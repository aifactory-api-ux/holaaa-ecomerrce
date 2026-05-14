import React from 'react';
import { Product } from '../types';
import { tokens } from '../styles/tokens';

interface ProductCardProps {
  product: Product;
  onAddToCart: (productId: string) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const styles: { [key: string]: React.CSSProperties } = {
    card: {
      backgroundColor: tokens.colors.surface,
      borderRadius: tokens.borderRadius.md,
      padding: tokens.spacing[4],
      boxShadow: tokens.shadows.sm,
    },
    image: {
      width: '100%',
      height: '150px',
      objectFit: 'cover',
      borderRadius: tokens.borderRadius.sm,
      marginBottom: tokens.spacing[3],
    },
    name: {
      fontWeight: tokens.typography.fontWeightBold,
      marginBottom: tokens.spacing[1],
    },
    price: {
      color: tokens.colors.primary,
      fontWeight: tokens.typography.fontWeightBold,
      fontSize: '1.125rem',
    },
    button: {
      width: '100%',
      marginTop: tokens.spacing[3],
      padding: tokens.spacing[2],
      backgroundColor: tokens.colors.primary,
      color: tokens.colors.surface,
      border: 'none',
      borderRadius: tokens.borderRadius.sm,
      cursor: 'pointer',
    },
  };

  return (
    <div style={styles.card}>
      <img src={product.imageUrl} alt={product.name} style={styles.image} />
      <h3 style={styles.name}>{product.name}</h3>
      <p style={styles.price}>${product.price.toFixed(2)}</p>
      <button style={styles.button} onClick={() => onAddToCart(product.id)}>
        Añadir al carrito
      </button>
    </div>
  );
}