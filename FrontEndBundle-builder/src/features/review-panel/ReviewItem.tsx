import React from 'react';
import clsx from 'clsx';
import { QuantityStepper } from '../../components/QuantityStepper';
import { Product } from '../../types';

export interface ReviewItemProps {
  product: Product;
  variantId: string;
  variantName?: string;
  quantity: number;
  onUpdateQuantity: (productId: string, variantId: string, quantity: number) => void;
}

const getImageUrl = (imageName: string) => {
  return new URL(`../../assets/images/${imageName}`, import.meta.url).href;
};

export const ReviewItem: React.FC<ReviewItemProps> = ({
  product,
  variantId,
  variantName,
  quantity,
  onUpdateQuantity
}) => {
  return (
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 bg-white border border-border-default rounded flex items-center justify-center shrink-0 p-1">
        <img src={getImageUrl(product.image)} alt={product.name} className="max-w-full max-h-full object-contain" />
      </div>
      <div className="flex-1 flex flex-col">
        <span className="text-sm font-medium text-text-primary leading-tight">
          {product.name}
        </span>
        {variantName && variantName !== 'default' && (
          <span className="text-xs text-text-secondary mt-0.5">Color: {variantName}</span>
        )}
      </div>
      <div className="flex items-center gap-3 shrink-0">
        <QuantityStepper 
          quantity={quantity}
          onIncrement={() => onUpdateQuantity(product.id, variantId, quantity + 1)}
          onDecrement={() => onUpdateQuantity(product.id, variantId, quantity - 1)}
        />
        <div className="text-right w-16">
          {product.originalPrice > product.price && (
            <span className="text-[10px] text-text-secondary line-through block">
              ${(product.originalPrice * quantity).toFixed(2)}
            </span>
          )}
          <span className={clsx("text-sm font-bold block", product.originalPrice > product.price ? "text-secondary" : "text-text-primary")}>
            {product.price === 0 ? 'FREE' : `$${(product.price * quantity).toFixed(2)}`}
          </span>
        </div>
      </div>
    </div>
  );
};
