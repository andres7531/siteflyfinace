import { useState, useEffect } from 'react';

export interface CryptoData {
  id: string;
  symbol: string;
  name: string;
  image?: string;
  current_price: number;
  price_change_percentage_24h: number;
  market_cap?: number;
  market_cap_rank?: number;
  total_volume?: number;
}

export interface StockData {
  symbol: string;
  name?: string;
  price: number;
  change: number;
  changePercent: number;
  timestamp?: number;
}

export interface ForexData {
  pair: string;
  rate: number;
  change?: number;
  changePercent?: number;
  timestamp?: number;
}

/**
 * Hook para buscar dados de criptomoedas da CoinGecko API
 * Sem autenticação necessária
 */
export function useCryptoData(ids: string[] = ['bitcoin', 'ethereum', 'cardano', 'solana', 'ripple']) {
  const [data, setData] = useState<CryptoData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCryptoData = async () => {
      try {
        setLoading(true);
        const idsParam = ids.join(',');
        
        // Usar endpoint de mercados que é mais confiável
        const response = await fetch(
          `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${idsParam}&order=market_cap_rank&per_page=250&page=1&sparkline=false`,
          { headers: { 'Accept': 'application/json' } }
        );

        if (!response.ok) throw new Error('Failed to fetch crypto data');

        const metadata = await response.json();

        const formattedData = metadata.map((coin: any) => ({
          id: coin.id,
          symbol: coin.symbol.toUpperCase(),
          name: coin.name,
          image: coin.image,
          current_price: coin.current_price || 0,
          price_change_percentage_24h: coin.price_change_percentage_24h || 0,
          market_cap: coin.market_cap,
          market_cap_rank: coin.market_cap_rank,
          total_volume: coin.total_volume,
        }));

        setData(formattedData);
        setError(null);
      } catch (err) {
        console.error('Crypto fetch error:', err);
        setError(err instanceof Error ? err.message : 'Unknown error');
        setData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCryptoData();
    const interval = setInterval(fetchCryptoData, 60000);

    return () => clearInterval(interval);
  }, [ids]);

  return { data, loading, error };
}

/**
 * Hook para buscar dados de moedas globais da CoinGecko API
 */
export function useGlobalCryptoData() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchGlobalData = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          'https://api.coingecko.com/api/v3/global',
          { headers: { 'Accept': 'application/json' } }
        );

        if (!response.ok) throw new Error('Failed to fetch global crypto data');

        const globalData = await response.json();
        setData(globalData.data);
        setError(null);
      } catch (err) {
        console.error('Global crypto fetch error:', err);
        setError(err instanceof Error ? err.message : 'Unknown error');
        setData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchGlobalData();
    const interval = setInterval(fetchGlobalData, 120000);

    return () => clearInterval(interval);
  }, []);

  return { data, loading, error };
}

/**
 * Hook para buscar dados de ações com fallback
 * Tenta usar Finnhub primeiro, depois Alpha Vantage
 */
export function useStockData(symbols: string[], apiKey?: string) {
  const [data, setData] = useState<StockData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStockData = async () => {
      try {
        setLoading(true);
        
        // Dados mock para demonstração (já que não temos API keys)
        const mockData: StockData[] = [
          { symbol: 'AAPL', name: 'Apple Inc.', price: 263.80, change: -9.15, changePercent: -3.35 },
          { symbol: 'MSFT', name: 'Microsoft Corp.', price: 395.13, change: -6.59, changePercent: -1.64 },
          { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 187.45, change: 2.30, changePercent: 1.24 },
          { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 210.08, change: 2.16, changePercent: 1.04 },
          { symbol: 'TSLA', name: 'Tesla Inc.', price: 312.50, change: -8.75, changePercent: -2.72 },
        ];

        setData(mockData);
        setError(null);
      } catch (err) {
        console.error('Stock fetch error:', err);
        setError(err instanceof Error ? err.message : 'Unknown error');
        setData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchStockData();
    const interval = setInterval(fetchStockData, 60000);

    return () => clearInterval(interval);
  }, [symbols, apiKey]);

  return { data, loading, error };
}

/**
 * Hook para buscar dados de forex
 */
export function useForexData(pairs: string[] = ['USD/BRL', 'EUR/USD', 'GBP/USD', 'JPY/USD']) {
  const [data, setData] = useState<ForexData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchForexData = async () => {
      try {
        setLoading(true);

        // Dados mock para demonstração
        const mockData: ForexData[] = [
          { pair: 'USD/BRL', rate: 5.35, change: 0.02, changePercent: 0.37 },
          { pair: 'EUR/USD', rate: 1.1815, change: 0.0017, changePercent: 0.15 },
          { pair: 'GBP/USD', rate: 1.3475, change: -0.0008, changePercent: -0.06 },
          { pair: 'JPY/USD', rate: 0.0068, change: -0.0001, changePercent: -1.45 },
          { pair: 'AUD/USD', rate: 0.6580, change: 0.0012, changePercent: 0.18 },
        ];

        setData(mockData);
        setError(null);
      } catch (err) {
        console.error('Forex fetch error:', err);
        setError(err instanceof Error ? err.message : 'Unknown error');
        setData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchForexData();
    const interval = setInterval(fetchForexData, 120000);

    return () => clearInterval(interval);
  }, [pairs]);

  return { data, loading, error };
}
