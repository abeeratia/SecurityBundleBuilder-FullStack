import React, { useMemo } from 'react';
import { useBundleBuilder } from '../../hooks/useBundleBuilder';
import { useCameras, usePlans, useSensors, useAccessories } from '../../hooks/useProducts';
import { QuantityStepper } from '../../components/QuantityStepper';
import { Product } from '../../types';
import clsx from 'clsx';
import { ReviewItem } from './ReviewItem';

export const ReviewPanel: React.FC = () => {
  const { selections, updateQuantity, saveForLater } = useBundleBuilder();

  const { data: cameras } = useCameras();
  const { data: plans } = usePlans();
  const { data: sensors } = useSensors();
  const { data: accessories } = useAccessories();

  const getImageUrl = (imageName: string) => {
    return new URL(`../../assets/images/${imageName}`, import.meta.url).href;
  };

  const calculateItems = (products: Product[] | undefined) => {
    if (!products) return [];
    
    const items: any[] = [];
    products.forEach(p => {
      const selectedVariants = selections[p.id];
      if (selectedVariants) {
        Object.entries(selectedVariants).forEach(([variantId, quantity]) => {
          if (quantity > 0) {
            const variant = p.variants?.find(v => v.id === variantId);
            items.push({
              product: p,
              variantId,
              variantName: variant?.name,
              variantImage: variant?.image,
              quantity,
            });
          }
        });
      }
    });
    return items;
  };

  const cameraItems = useMemo(() => calculateItems(cameras), [cameras, selections]);
  const sensorItems = useMemo(() => calculateItems(sensors), [sensors, selections]);
  const accessoryItems = useMemo(() => calculateItems(accessories), [accessories, selections]);
  const planItems = useMemo(() => calculateItems(plans), [plans, selections]);

  const allItems = [...cameraItems, ...sensorItems, ...accessoryItems, ...planItems];

  const { totalPrice, originalTotal, savings } = useMemo(() => {
    let t = 0;
    let o = 0;
    allItems.forEach(item => {
      t += item.product.price * item.quantity;
      o += item.product.originalPrice * item.quantity;
    });
    return {
      totalPrice: t,
      originalTotal: o,
      savings: o - t
    };
  }, [allItems]);

  const renderSection = (title: string, items: any[]) => {
    if (items.length === 0) return null;
    return (
      <div className="mb-6">
        <h3 className="text-[10px] font-bold text-text-secondary tracking-widest uppercase mb-4">{title}</h3>
        <div className="space-y-4">
          {items.map((item, idx) => (
            <ReviewItem 
              key={`${item.product.id}-${item.variantId}-${idx}`}
              product={item.product}
              variantId={item.variantId}
              variantName={item.variantName}
              quantity={item.quantity}
              onUpdateQuantity={updateQuantity}
            />
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-[#F6F9FF] rounded-xl p-5 md:p-6 lg:p-8 sticky top-8">
      <div className="mb-6">
        <div className="text-[10px] font-bold text-text-secondary tracking-widest uppercase mb-2">REVIEW</div>
        <h2 className="text-xl md:text-[22px] font-bold text-text-primary mb-1">Your security system</h2>
        <p className="text-sm text-text-secondary">
          Review your personalized protection system designed to keep what matters most safe.
        </p>
      </div>

      <div className="space-y-6 flex-1 overflow-y-auto max-h-[calc(100vh-450px)] pr-2 custom-scrollbar">
        {renderSection('Cameras', cameraItems)}
        {renderSection('Sensors', sensorItems)}
        {renderSection('Accessories', accessoryItems)}
        {renderSection('Plan', planItems)}
      </div>

      <div className="mt-8 pt-6 border-t border-border-default space-y-4">
        <div className="flex items-center justify-between border-b border-border-default pb-6">
          <div className="flex items-center gap-3">
             <img src={getImageUrl('FastShipping.svg')} alt="Fast Shipping" className="w-8 h-8" />
             <span className="text-sm font-medium text-text-primary">Fast Shipping</span>
          </div>
          <div className="text-right">
             <span className="text-[10px] text-text-secondary line-through block">$6.99</span>
             <span className="text-sm font-bold text-secondary">FREE</span>
          </div>
        </div>

        <div className="flex items-center sm:items-start justify-between mt-6">
          <div className="flex gap-3 items-center sm:items-start">
            <img src={getImageUrl('SatisfactionBadge.svg')} alt="Satisfaction Guarantee" className="w-14 h-14 md:w-16 md:h-16 shrink-0" />
            <div className="mt-1 hidden sm:block">
              <div className="text-sm font-bold text-text-primary mb-1">30-day hassle-free returns</div>
              <div className="text-[10px] text-text-secondary max-w-[150px] leading-relaxed">If you're not totally in love with the product, we will refund you 100%.</div>
            </div>
          </div>
          <div className="text-right flex flex-col items-end">
             <div className="bg-[#4E2FD2] text-white text-[10px] font-bold px-3 py-1 rounded-full mb-2 tracking-wider">as low as $19.19/mo</div>
             <div className="flex items-baseline gap-2">
               <span className="text-sm text-text-secondary line-through">${originalTotal.toFixed(2)}</span>
               <span className="text-2xl font-bold text-[#4E2FD2]">${totalPrice.toFixed(2)}</span>
             </div>
          </div>
        </div>

        {savings > 0 && (
          <div className="text-center text-[10px] font-medium text-[#00A87E] my-4">
            Congrats! You're saving ${savings.toFixed(2)} on your security bundle!
          </div>
        )}

        <button className="w-full bg-secondary text-white font-bold py-3.5 rounded-md hover:bg-[#3d23ac] transition-colors shadow-sm text-sm">
          Checkout
        </button>

        <div className="text-center pt-2">
          <button 
            onClick={saveForLater}
            className="text-text-secondary text-xs underline hover:text-text-primary"
          >
            Save my system for later
          </button>
        </div>
      </div>
    </div>
  );
};
