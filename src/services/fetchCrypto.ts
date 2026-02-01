import type { CryptoAsset } from "../types/crypto";

const BASE_URL = "https://api.coingecko.com/api/v3";

// Fetch 50 top cryptocurrencies
export const fetchCryptoAssets = async (): Promise<CryptoAsset[]> => {
  const response = await fetch(
    `${BASE_URL}/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=50&page=1`,
  );

  if (!response.ok) {
    throw new Error("Failed to fetch crypto data");
  }

  return response.json();
};

// Get price for one cryptocurrency
export const fetchCryptoPrice = async (cryptoId: string): Promise<number> => {
  const response = await fetch(
    `${BASE_URL}/simple/price?ids=${cryptoId}&vs_currencies=usd`,
  );

  if (!response.ok) {
    throw new Error("Failed to fetch price");
  }

  const data = await response.json();
  return data[cryptoId]?.usd || 0;
};
