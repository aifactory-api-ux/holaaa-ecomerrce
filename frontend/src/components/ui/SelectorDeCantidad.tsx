import React from 'react';
import { tokens } from '../../styles/tokens';
import { BotonSecundario } from './BotonSecundario';

interface SelectorDeCantidadProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}

export function SelectorDeCantidad({ value, onChange, min = 1, max = 99 }: SelectorDeCantidadProps) {
  const styles: { [key: string]: React.CSSProperties } = {
    container: {
      display: 'flex',
      alignItems: 'center',
      gap: tokens.spacing[2],
    },
    button: {
      width: '32px',
      height: '32px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '1.25rem',
      fontWeight: 'bold',
    },
    value: {
      minWidth: '40px',
      textAlign: 'center',
      fontSize: '1rem',
      fontWeight: tokens.typography.fontWeightBold,
    },
  };

  return (
    <div style={styles.container}>
      <BotonSecundario
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
      >
        -
      </BotonSecundario>
      <span style={styles.value}>{value}</span>
      <BotonSecundario
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
      >
        +
      </BotonSecundario>
    </div>
  );
}