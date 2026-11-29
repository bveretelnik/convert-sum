import { useQuery } from '@tanstack/react-query';
import { DEFAULT_STALE_TIME, NBU_API_BASE } from '../config.js';

export default function useExchangeRates(date) {
  const formattedDate = date.replaceAll('-', '');
  const API_URL = `${NBU_API_BASE}?date=${formattedDate}&json`;

  return useQuery({
    queryKey: ['exchangeRates', date],
    enabled: Boolean(date),
    queryFn: async () => {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return await response.json();
    },
    staleTime: DEFAULT_STALE_TIME,
  });
}
