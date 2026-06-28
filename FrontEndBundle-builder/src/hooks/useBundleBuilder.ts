import { useCallback } from 'react';
import { SelectionState } from '../types';
import { useLocalStorage } from './useLocalStorage';

const STORAGE_KEY = 'bundle_builder_state';

const initialState: SelectionState = {
  'cam-v4': { 'white': 1 },
  'cam-pan-v3': { 'white': 2 },
  'sense-motion': { 'default': 2 },
  'sense-hub': { 'default': 1 },
  'microsd-256': { 'default': 2 },
  'cam-unlimited': { 'default': 1 },
};

export const useBundleBuilder = () => {
  const [selections, setSelections] = useLocalStorage<SelectionState>(STORAGE_KEY, initialState);

  const updateQuantity = useCallback((productId: string, variantId: string, quantity: number) => {
    setSelections((prev) => {
      const productSelections = { ...(prev[productId] || {}) };
      
      if (quantity <= 0) {
        delete productSelections[variantId];
      } else {
        productSelections[variantId] = quantity;
      }

      const newState = { ...prev };
      
      if (Object.keys(productSelections).length === 0) {
        delete newState[productId];
      } else {
        newState[productId] = productSelections;
      }
      
      return newState;
    });
  }, [setSelections]);

  const getQuantity = useCallback((productId: string, variantId: string) => {
    return selections[productId]?.[variantId] || 0;
  }, [selections]);

  const saveForLater = useCallback(() => {
    // Already persisted by useLocalStorage, just notify user
    alert('System saved for later!');
  }, []);

  return {
    selections,
    updateQuantity,
    getQuantity,
    saveForLater
  };
};
