import React from 'react';
import { Product } from '../../types';
import { tokens } from '../../styles/tokens';
import { BotonCtaPrimario } from './BotonCtaPrimario';

interface TarjetaDeProductoProps {
  product: Product;
  onAddToCart: (productId: string) => void;
}

export function TarjetaDeProducto({ product, onAddToCart }: TarjetaDeProductoProps) {
  const styles: { [key: string]: React.CSSProperties } = {
    card: {
      backgroundColor: tokens.colors.surface,
      borderRadius: tokens.borderRadius.md,
      overflow: 'hidden',
      boxShadow: tokens.shadows.md,
      transition: 'transform 0.2s ease',
    },
    image: {
      width: '100%',
      height: '200px',
      objectFit: 'cover',
      backgroundColor: tokens.colors.secondary,
    },
    content: {
      padding: tokens.spacing[4],
    },
    name: {
      fontSize: '1.125rem',
      fontWeight: tokens.typography.fontWeightBold,
      color: tokens.colors.text,
      marginBottom: tokens.spacing[2],
    },
    origin: {
      fontSize: '0.875rem',
      color: tokens.colors.secondary,
      marginBottom: tokens.spacing[2],
    },
    description: {
      fontSize: '0.875rem',
      color: tokens.colors.text,
      marginBottom: tokens.spacing[3],
      opacity: 0.8,
    },
    price: {
      fontSize: '1.25rem',
      fontWeight: tokens.typography.fontWeightBold,
      color: tokens.colors.primary,
      marginBottom: tokens.spacing[3],
    },
    stock: {
      fontSize: '0.75rem',
      color: product.stock > 0 ? tokens.colors.success : tokens.colors.error,
      marginBottom: tokens.spacing[3],
    },
  };

  return (
    <div style={styles.card}>
      <img src={product.imageUrl} alt={product.name} style={styles.image} />
      <div style={styles.content}>
        <h3 style={styles.name}>{product.name}</h3>
        <p style={styles.origin}>🌍 {product.origin} • {product.roastLevel}</p>
        <p style={styles.description}>{product.description}</p>
        <p style={styles.price}>${product.price.toFixed(2)}</p>
        <p style={styles.stock}>
          {product.stock > 0 ? `✓ ${product.stock} en stock` : 'Agotado'}
        </p>
        <BotonCtaPrimario onClick={() => onAddToCart(product.id)} disabled={product.stock === 0}>
          Añadir al carrito
        </BotonCtaPrimario>
      </div>
    </div>
  );
}