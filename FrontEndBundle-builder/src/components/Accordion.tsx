import React from 'react';
import clsx from 'clsx';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { AccordionItemProps } from '../../types';

export const AccordionItem: React.FC<AccordionItemProps> = ({
  title,
  stepNumber,
  totalSteps,
  isOpen,
  onToggle,
  children,
  selectedCount = 0,
  icon,
}) => {
  return (
    <div className={clsx(
      "border-b border-border-default transition-colors",
      isOpen ? "bg-[#F4F7FF] rounded-xl border-transparent mb-4" : "bg-white"
    )}>
      <div className={clsx(
        "px-4 md:px-6 pt-4 md:pt-5 pb-2 text-[10px] font-bold text-text-secondary tracking-widest uppercase",
      )}>
        Step {stepNumber} of {totalSteps}
      </div>
      
      <button
        onClick={onToggle}
        className={clsx(
          "w-full px-4 md:px-6 flex items-center justify-between transition-colors",
          isOpen ? "pb-3 md:pb-4" : "pb-4 md:pb-5 hover:bg-gray-50"
        )}
      >
        <div className="flex items-center gap-3">
          {icon && <div className="text-text-secondary flex items-center justify-center shrink-0">{icon}</div>}
          <h2 className="text-[17px] font-bold text-text-primary">{title}</h2>
        </div>
        <div className="flex items-center gap-3">
          {selectedCount > 0 && (
            <span className="text-[#4E2FD2] text-[13px] font-medium flex items-center gap-1.5">
              {selectedCount} selected
              {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </span>
          )}
          {selectedCount === 0 && (
             <span className="text-[#4E2FD2] flex items-center">
               {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
             </span>
          )}
        </div>
      </button>
      
      {isOpen && (
        <div className="px-4 md:px-6 pb-6 md:pb-8 pt-2">
          {children}
        </div>
      )}
    </div>
  );
};
