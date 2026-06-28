import React from 'react';

export interface Variant {
  id: string;
  name: string;
  colorCode: string;
  image?: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  image: string;
  price: number;
  originalPrice: number;
  discountBadge: string | null;
  variants: Variant[];
  unit?: string;
}

export type SelectionState = Record<string, Record<string, number>>;

export interface ProductCardProps {
  product: Product;
  quantities: Record<string, number>;
  onUpdateQuantity: (variantId: string, quantity: number) => void;
}

export interface AccordionItemProps {
  title: string;
  stepNumber: number;
  totalSteps: number;
  isOpen: boolean;
  onToggle: () => void;
  children: React.ReactNode;
  selectedCount?: number;
  icon?: React.ReactNode;
}
