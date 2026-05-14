import React from 'react';
import { Product } from '../../types';
import { TarjetaDeProducto } from './TarjetaDeProducto';

interface ProductListProps {
  products: Product[];
  onSelect: (id: string) => void;
}

export function ProductList({ products, onSelect }: ProductListProps) {
  const styles: { [key: string]: React.CSSProperties } = {
    grid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
      gap: '1.5rem',
      padding: '1rem 0',
    },
  };

  return (
    <div style={styles.grid}>
      {products.map((product) => (
        <TarjetaDeProducto
          key={product.id}
          product={product}
          onAddToCart={onSelect}
        />
      ))}
    </div>
  );
}