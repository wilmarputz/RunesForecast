const API_BASE_URL = '/api/ordiscan';
const HIRO_API_BASE_URL = '/api/hiro';

async function fetchWithErrorHandling(url: string) {
  const response = await fetch(url);
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
  }
  return response.json();
}

export const fetchRuneBalances = async (address: string) => {
  return fetchWithErrorHandling(`${API_BASE_URL}/address/${address}/runes`);
};

export const fetchRuneInfo = async (runeName: string) => {
  return fetchWithErrorHandling(`${API_BASE_URL}/rune/${runeName}`);
};

export const fetchRuneMarketInfo = async (runeName: string) => {
  return fetchWithErrorHandling(`${API_BASE_URL}/rune/${runeName}/market`);
};

export const fetchHiroBalances = async (address: string) => {
  return fetchWithErrorHandling(`${HIRO_API_BASE_URL}/runes/v1/addresses/${address}/balances`);
};
