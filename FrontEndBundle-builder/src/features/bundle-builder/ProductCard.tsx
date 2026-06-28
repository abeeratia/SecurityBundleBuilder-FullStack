import React, { useState } from 'react';
import { Product, ProductCardProps } from '../../types';
import { QuantityStepper } from '../../components/QuantityStepper';
import clsx from 'clsx';

import { useProductVariant } from '../../hooks/useProductVariant';

export const ProductCard: React.FC<ProductCardProps> = ({ product, quantities, onUpdateQuantity }) => {
  const { hasVariants, activeVariant, setActiveVariant, currentQuantity, isSelected } = useProductVariant(product, quantities);

  const renderDescription = (text: string) => {
    const parts = text.split(/(\[.*?\]\(.*?\))/);
    return parts.map((part, index) => {
      const match = part.match(/\[(.*?)\]\((.*?)\)/);
      if (match) {
        return <a key={index} href={match[2]} className="text-secondary underline hover:no-underline font-medium ml-1 text-[11px]">{match[1]}</a>;
      }
      return <span key={index}>{part}</span>;
    });
  };

  const getImageUrl = (imageName: string) => {
    if (!imageName) return '';
    return new URL(`../../assets/images/${imageName}`, import.meta.url).href;
  };

  return (
    <div className={clsx(
      "border rounded-xl p-4 flex flex-col relative transition-all duration-200 bg-white",
      isSelected ? "border-secondary ring-1 ring-secondary" : "border-border-default hover:border-gray-300"
    )}>
      {product.discountBadge && (
        <div className="absolute top-4 left-4 z-10">
          <span className="bg-secondary text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
            {product.discountBadge}
          </span>
        </div>
      )}
      
      <div className="h-32 w-full flex items-center justify-center mb-4">
        <img src={getImageUrl(product.image)} alt={product.name} className="max-h-full object-contain" />
      </div>

      <div className="flex-1 flex flex-col">
        <h3 className="text-text-primary font-bold text-[15px] mb-1">{product.name}</h3>
        {product.description && (
          <p className="text-text-secondary text-[11px] leading-tight mb-3">
            {renderDescription(product.description)}
          </p>
        )}
        
        <div className="mt-auto">
          {hasVariants && (
            <div className="flex items-center gap-1.5 mb-4 flex-wrap">
              {product.variants.map((variant) => (
                <button
                  key={variant.id}
                  onClick={() => setActiveVariant(variant.id)}
                  className={clsx(
                    "rounded transition-all duration-200 border-2 overflow-hidden",
                    activeVariant === variant.id ? "border-[#4E2FD2] shadow-sm" : "border-transparent hover:border-gray-300"
                  )}
                >
                  {variant.image ? (
                    <img src={getImageUrl(variant.image)} alt={variant.name} className="block" />
                  ) : (
                    <div className="flex items-center gap-1.5 px-2 py-1 bg-white text-[11px] font-medium text-text-secondary">
                      <div 
                        className="w-3 h-3 rounded-full border border-gray-200"
                        style={{ backgroundColor: variant.colorCode }}
                      />
                      {variant.name}
                    </div>
                  )}
                </button>
              ))}
            </div>
          )}

          <div className="flex items-center justify-between border-t border-gray-100 pt-4 mt-2">
            <QuantityStepper 
              quantity={currentQuantity}
              onIncrement={() => onUpdateQuantity(activeVariant, currentQuantity + 1)}
              onDecrement={() => onUpdateQuantity(activeVariant, currentQuantity - 1)}
            />
            
            <div className="text-right flex flex-col items-end leading-tight">
              {product.originalPrice > product.price && (
                <span className="text-[#E13B26] text-[11px] line-through block mb-0.5">
                  ${product.originalPrice.toFixed(2)}{product.unit || ''}
                </span>
              )}
              <span className="font-bold text-[15px] block text-text-primary">
                ${product.price.toFixed(2)}{product.unit || ''}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
