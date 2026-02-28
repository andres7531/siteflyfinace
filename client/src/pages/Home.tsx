import { useCryptoData, useGlobalCryptoData, useStockData, useForexData } from '@/hooks/useFinancialData';
import { CryptoCard } from '@/components/CryptoCard';
import { StockCard } from '@/components/StockCard';
import { ForexCard } from '@/components/ForexCard';
import { Loader2, RefreshCw } from 'lucide-react';
import { useState } from 'react';

/**
 * Design Philosophy: Cyberpunk Elegante
 * - Dark theme with neon colors (cyan, purple, green)
 * - Glassmorphism effects on cards
 * - Monospace typography for financial data
 * - Animated elements with smooth transitions
 */
export default function Home() {
  const cryptoIds = ['bitcoin', 'ethereum', 'cardano', 'solana', 'ripple', 'dogecoin', 'polkadot', 'litecoin'];
  const stockSymbols = ['AAPL', 'MSFT', 'GOOGL', 'AMZN', 'TSLA'];
  const forexPairs = ['USD/BRL', 'EUR/USD', 'GBP/USD', 'JPY/USD', 'AUD/USD'];

  // Mock data para criptomoedas
  const mockCryptoData = [
    { id: 'bitcoin', symbol: 'BTC', name: 'Bitcoin', image: 'https://coin-images.coingecko.com/coins/images/1/large/bitcoin.png', current_price: 65555.01, price_change_percentage_24h: -2.87, market_cap_rank: 1, market_cap: 1290000000000, total_volume: 42000000000 },
    { id: 'ethereum', symbol: 'ETH', name: 'Ethereum', image: 'https://coin-images.coingecko.com/coins/images/279/large/ethereum.png', current_price: 1927.15, price_change_percentage_24h: -4.97, market_cap_rank: 2, market_cap: 231000000000, total_volume: 15000000000 },
    { id: 'cardano', symbol: 'ADA', name: 'Cardano', image: 'https://coin-images.coingecko.com/coins/images/325/large/Cardano.png', current_price: 1.15, price_change_percentage_24h: 3.45, market_cap_rank: 4, market_cap: 42000000000, total_volume: 2500000000 },
    { id: 'solana', symbol: 'SOL', name: 'Solana', image: 'https://coin-images.coingecko.com/coins/images/4128/large/solana.png', current_price: 198.75, price_change_percentage_24h: 5.12, market_cap_rank: 5, market_cap: 65000000000, total_volume: 3200000000 },
    { id: 'ripple', symbol: 'XRP', name: 'XRP', image: 'https://coin-images.coingecko.com/coins/images/44/large/xrp-symbol-white-128.png', current_price: 2.45, price_change_percentage_24h: 1.23, market_cap_rank: 6, market_cap: 135000000000, total_volume: 5800000000 },
    { id: 'dogecoin', symbol: 'DOGE', name: 'Dogecoin', image: 'https://coin-images.coingecko.com/coins/images/5/large/dogecoin.png', current_price: 0.42, price_change_percentage_24h: -1.50, market_cap_rank: 8, market_cap: 62000000000, total_volume: 1200000000 },
    { id: 'polkadot', symbol: 'DOT', name: 'Polkadot', image: 'https://coin-images.coingecko.com/coins/images/12171/large/polkadot.png', current_price: 8.95, price_change_percentage_24h: 2.78, market_cap_rank: 9, market_cap: 28000000000, total_volume: 980000000 },
    { id: 'litecoin', symbol: 'LTC', name: 'Litecoin', image: 'https://coin-images.coingecko.com/coins/images/2/large/litecoin.png', current_price: 185.30, price_change_percentage_24h: -0.95, market_cap_rank: 12, market_cap: 15000000000, total_volume: 850000000 },
  ];

  const mockGlobalData = {
    total_market_cap: { usd: 2.34e12 },
    total_volume: { usd: 104.77e9 },
    btc_dominance: 56.1,
  };

  const { data: cryptoData = mockCryptoData, loading: cryptoLoading } = useCryptoData(cryptoIds);
  const { data: globalData = mockGlobalData, loading: globalLoading } = useGlobalCryptoData();
  const { data: stockData, loading: stockLoading } = useStockData(stockSymbols);
  const { data: forexData, loading: forexLoading } = useForexData(forexPairs);

  const [lastUpdate, setLastUpdate] = useState(new Date());

  const handleRefresh = () => {
    setLastUpdate(new Date());
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section
        className="relative py-12 md:py-20 overflow-hidden"
        style={{
          backgroundImage: `url('https://d2xsxph8kpxj0f.cloudfront.net/310519663217729880/SJpKKVHxxBotiXFa38w2Nw/hero-crypto-neon-fikoPt5ujAnv9Sq4mwMwtF.webp')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/60" />

        {/* Content */}
        <div className="container relative z-10">
          <div className="max-w-2xl">
            <h1 className="font-display text-white mb-4">
              <span className="gradient-text">Fly Finance</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-6">
              Acompanhe cotações de criptomoedas, ações globais e taxas de câmbio em tempo real com nossa plataforma futurista.
            </p>
            <div className="flex gap-4 items-center">
              <button
                onClick={handleRefresh}
                className="flex items-center gap-2 px-4 py-2 bg-cyan-500/20 border border-cyan-400/50 rounded-lg text-cyan-400 hover:bg-cyan-500/30 transition-all duration-300"
              >
                <RefreshCw className="w-4 h-4" />
                Atualizar
              </button>
              <p className="text-xs text-gray-500">
                Última atualização: {lastUpdate.toLocaleTimeString('pt-BR')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Global Crypto Stats */}
      {globalData && (
        <section className="py-8 md:py-12 border-b border-gray-800/50">
          <div className="container">
            <h2 className="font-heading text-white mb-6">Mercado Global de Criptomoedas</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="glass p-4 rounded-lg border border-cyan-500/20">
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">
                  Market Cap Global
                </p>
                <p className="font-mono-display text-xl text-cyan-400">
                  ${(globalData.total_market_cap?.usd / 1e12).toFixed(2)}T
                </p>
              </div>
              <div className="glass p-4 rounded-lg border border-purple-500/20">
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">
                  Volume 24h
                </p>
                <p className="font-mono-display text-xl text-purple-400">
                  ${(globalData.total_volume?.usd / 1e9).toFixed(2)}B
                </p>
              </div>
              <div className="glass p-4 rounded-lg border border-pink-500/20">
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">
                  Dominância BTC
                </p>
                <p className="font-mono-display text-xl text-pink-400">
                  {globalData.btc_dominance?.toFixed(2)}%
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Cryptocurrencies Section */}
      <section className="py-12 md:py-16 border-b border-gray-800/50">
        <div className="container">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-heading text-white">Criptomoedas</h2>
            {cryptoLoading && <Loader2 className="w-5 h-5 text-cyan-400 animate-spin" />}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {cryptoData.map((crypto) => (
              <CryptoCard key={crypto.id} crypto={crypto} />
            ))}
          </div>
        </div>
      </section>

      {/* Stocks Section */}
      <section className="py-12 md:py-16 border-b border-gray-800/50">
        <div className="container">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-heading text-white">Ações Principais</h2>
            {stockLoading && <Loader2 className="w-5 h-5 text-purple-400 animate-spin" />}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {stockData.map((stock) => (
              <StockCard key={stock.symbol} stock={stock} />
            ))}
          </div>
        </div>
      </section>

      {/* Forex Section */}
      <section className="py-12 md:py-16">
        <div className="container">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-heading text-white">Câmbio (Forex)</h2>
            {forexLoading && <Loader2 className="w-5 h-5 text-pink-400 animate-spin" />}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {forexData.map((forex) => (
              <ForexCard key={forex.pair} forex={forex} />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-gray-800/50 mt-12">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-heading text-white mb-4">Fly Finance</h3>
              <p className="text-sm text-gray-400">
                Plataforma de cotações financeiras em tempo real com dados de criptomoedas, ações e forex.
              </p>
            </div>
            <div>
              <h4 className="font-mono-display text-white mb-4">Fontes de Dados</h4>
              <ul className="text-sm text-gray-400 space-y-2">
                <li>• CoinGecko API (Criptomoedas)</li>
                <li>• Finnhub API (Ações)</li>
                <li>• Alpha Vantage (Forex)</li>
              </ul>
            </div>
            <div>
              <h4 className="font-mono-display text-white mb-4">Informações</h4>
              <ul className="text-sm text-gray-400 space-y-2">
                <li>• Dados atualizados a cada minuto</li>
                <li>• Sem taxas ou registros</li>
                <li>• Sempre disponível</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800/50 pt-8 text-center text-sm text-gray-500">
            <p>© 2026 Fly Finance. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
