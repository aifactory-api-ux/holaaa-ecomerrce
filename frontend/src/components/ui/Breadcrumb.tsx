import React from 'react';
import { tokens } from '../../styles/tokens';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  const styles: { [key: string]: React.CSSProperties } = {
    container: {
      display: 'flex',
      alignItems: 'center',
      gap: tokens.spacing[2],
      fontSize: '0.875rem',
      marginBottom: tokens.spacing[4],
    },
    item: {
      color: tokens.colors.secondary,
    },
    link: {
      color: tokens.colors.primary,
      textDecoration: 'none',
    },
    separator: {
      color: tokens.colors.secondary,
      opacity: 0.5,
    },
  };

  return (
    <nav style={styles.container}>
      {items.map((item, index) => (
        <React.Fragment key={index}>
          {index > 0 && <span style={styles.separator}>/</span>}
          {item.href ? (
            <a href={item.href} style={styles.link}>{item.label}</a>
          ) : (
            <span style={styles.item}>{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}