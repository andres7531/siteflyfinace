import { CryptoData } from '@/hooks/useFinancialData';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface CryptoCardProps {
  crypto: CryptoData;
}

export function CryptoCard({ crypto }: CryptoCardProps) {
  const isPositive = crypto.price_change_percentage_24h >= 0;
  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(crypto.current_price);

  const changeColor = isPositive ? 'text-green-400' : 'text-red-400';
  const bgColor = isPositive ? 'bg-green-500/10' : 'bg-red-500/10';

  return (
    <div className="glass p-4 md:p-6 rounded-xl border border-cyan-500/30 hover:border-cyan-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          {crypto.image && (
            <img
              src={crypto.image}
              alt={crypto.name}
              className="w-10 h-10 rounded-full"
            />
          )}
          <div>
            <h3 className="font-mono-display text-white">{crypto.symbol}</h3>
            <p className="text-sm text-gray-400">{crypto.name}</p>
          </div>
        </div>
        {isPositive ? (
          <TrendingUp className="w-5 h-5 text-green-400" />
        ) : (
          <TrendingDown className="w-5 h-5 text-red-400" />
        )}
      </div>

      <div className="space-y-3">
        <div>
          <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">
            Preço
          </p>
          <p className="font-mono-display text-xl md:text-2xl text-cyan-400">
            {formattedPrice}
          </p>
        </div>

        <div className={`${bgColor} rounded-lg p-3 border border-gray-700/50`}>
          <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">
            Mudança 24h
          </p>
          <p className={`${changeColor} font-mono-display text-lg`}>
            {isPositive ? '+' : ''}
            {crypto.price_change_percentage_24h.toFixed(2)}%
          </p>
        </div>

        {crypto.market_cap_rank && (
          <div className="flex justify-between items-center text-xs text-gray-400">
            <span>Rank</span>
            <span className="text-cyan-400 font-mono">#{crypto.market_cap_rank}</span>
          </div>
        )}
      </div>
    </div>
  );
}
