import React from 'react';
import { Minus, Plus } from 'lucide-react';
import clsx from 'clsx';

interface QuantityStepperProps {
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
  className?: string;
}

export const QuantityStepper: React.FC<QuantityStepperProps> = ({ quantity, onIncrement, onDecrement, className }) => {
  return (
    <div className={clsx("flex items-center gap-4", className)}>
      <button 
        onClick={onDecrement} 
        disabled={quantity <= 0}
        className="w-6 h-6 flex items-center justify-center border border-border-default rounded-md disabled:opacity-50 text-text-secondary hover:bg-gray-50 transition-colors"
      >
        <Minus size={14} />
      </button>
      <span className="text-text-primary text-sm font-medium w-4 text-center">{quantity}</span>
      <button 
        onClick={onIncrement}
        className="w-6 h-6 flex items-center justify-center border border-border-default rounded-md text-text-secondary hover:bg-gray-50 transition-colors"
      >
        <Plus size={14} />
      </button>
    </div>
  );
};
