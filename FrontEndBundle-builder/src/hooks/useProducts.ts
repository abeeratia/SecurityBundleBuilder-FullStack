import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../api/client';
import { Product } from '../types';

const fetchProducts = async (endpoint: string): Promise<Product[]> => {
  const { data } = await apiClient.get<Product[]>(endpoint);
  return data;
};

export const useCameras = () => {
  return useQuery({
    queryKey: ['cameras'],
    queryFn: () => fetchProducts('/cameras'),
  });
};

export const usePlans = () => {
  return useQuery({
    queryKey: ['plans'],
    queryFn: () => fetchProducts('/plans'),
  });
};

export const useSensors = () => {
  return useQuery({
    queryKey: ['sensors'],
    queryFn: () => fetchProducts('/sensors'),
  });
};

export const useAccessories = () => {
  return useQuery({
    queryKey: ['accessories'],
    queryFn: () => fetchProducts('/accessories'),
  });
};
