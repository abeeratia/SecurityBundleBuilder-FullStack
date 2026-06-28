import { useState } from 'react';
import { Product } from '../types';

export const useProductVariant = (product: Product, quantities: Record<string, number>) => {
  const hasVariants = product.variants && product.variants.length > 0;
  
  // Default to first variant if it exists, otherwise 'default'
  const [activeVariant, setActiveVariant] = useState(hasVariants ? product.variants[0].id : 'default');

  const currentQuantity = quantities[activeVariant] || 0;
  const isSelected = Object.values(quantities).some(q => q > 0);

  return {
    hasVariants,
    activeVariant,
    setActiveVariant,
    currentQuantity,
    isSelected
  };
};
