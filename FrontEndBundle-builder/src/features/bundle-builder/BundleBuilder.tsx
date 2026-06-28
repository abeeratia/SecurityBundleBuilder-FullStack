import React, { useState } from 'react';
import { AccordionItem } from '../../components/Accordion';
import { ProductCard } from './ProductCard';
import { useCameras, usePlans, useSensors, useAccessories } from '../../hooks/useProducts';
import { useBundleBuilder } from '../../hooks/useBundleBuilder';
import { Product } from '../../types';

export const BundleBuilder: React.FC = () => {
  const [openStep, setOpenStep] = useState<number>(1);
  const { selections, updateQuantity } = useBundleBuilder();

  const { data: cameras, isLoading: loadingCameras } = useCameras();
  const { data: plans, isLoading: loadingPlans } = usePlans();
  const { data: sensors, isLoading: loadingSensors } = useSensors();
  const { data: accessories, isLoading: loadingAccessories } = useAccessories();

  const getIconUrl = (imageName: string) => {
    return new URL(`../../assets/images/${imageName}`, import.meta.url).href;
  };

  const IconCamera = <img src={getIconUrl('ChooseYourCameras.svg')} alt="icon" className="w-5 h-5 object-contain" />;
  const IconPlan = <img src={getIconUrl('chooseYourPlane.svg')} alt="icon" className="w-5 h-5 object-contain" />;
  const IconSensors = <img src={getIconUrl('ChooseYourSensors.svg')} alt="icon" className="w-5 h-5 object-contain" />;
  const IconProtection = <img src={getIconUrl('AddExtraProtection.svg')} alt="icon" className="w-5 h-5 object-contain" />;

  const getSelectedCount = (products: Product[]) => {
    if (!products) return 0;
    let count = 0;
    products.forEach(p => {
      const variants = selections[p.id] || {};
      Object.values(variants).forEach(q => {
        count += q;
      });
    });
    return count;
  };

  const nextStep = () => {
    setOpenStep(prev => Math.min(prev + 1, 4));
  };

  const steps = [
    {
      id: 1,
      title: 'Choose your cameras',
      icon: IconCamera,
      data: cameras,
      isLoading: loadingCameras,
      nextText: 'Next: Choose your plan',
    },
    {
      id: 2,
      title: 'Choose your plan',
      icon: IconPlan,
      data: plans,
      isLoading: loadingPlans,
      nextText: 'Next: Choose your sensors',
    },
    {
      id: 3,
      title: 'Choose your sensors',
      icon: IconSensors,
      data: sensors,
      isLoading: loadingSensors,
      nextText: 'Next: Add extra protection',
    },
    {
      id: 4,
      title: 'Add extra protection',
      icon: IconProtection,
      data: accessories,
      isLoading: loadingAccessories,
      nextText: null,
    },
  ];

  return (
    <div className="w-full">
      <div className="mb-6 md:mb-8 mt-2 text-center">
        <h1 className="text-2xl md:text-[28px] font-bold text-text-primary">Let's get started!</h1>
      </div>

      {steps.map((step) => (
        <AccordionItem
          key={step.id}
          title={step.title}
          stepNumber={step.id}
          totalSteps={steps.length}
          isOpen={openStep === step.id}
          onToggle={() => setOpenStep(step.id)}
          selectedCount={getSelectedCount(step.data || [])}
          icon={step.icon}
        >
          {step.isLoading ? (
            <div className="py-8 text-center text-text-secondary">Loading {step.title.toLowerCase()}...</div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {step.data?.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    quantities={selections[product.id] || {}}
                    onUpdateQuantity={(variantId, quantity) => updateQuantity(product.id, variantId, quantity)}
                  />
                ))}
              </div>
              {step.nextText && (
                <div className="mt-6 flex justify-center">
                  <button
                    onClick={nextStep}
                    className="px-6 py-2 border border-[#4E2FD2] text-[#4E2FD2] text-[13px] font-semibold rounded-md hover:bg-[#4E2FD2] hover:text-white transition-colors bg-white"
                  >
                    {step.nextText}
                  </button>
                </div>
              )}
            </>
          )}
        </AccordionItem>
      ))}
    </div>
  );
};
