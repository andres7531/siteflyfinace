import { StockData } from '@/hooks/useFinancialData';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface StockCardProps {
  stock: StockData;
}

export function StockCard({ stock }: StockCardProps) {
  const isPositive = stock.changePercent >= 0;
  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(stock.price);

  const changeColor = isPositive ? 'text-green-400' : 'text-red-400';
  const bgColor = isPositive ? 'bg-green-500/10' : 'bg-red-500/10';

  return (
    <div className="glass p-4 md:p-6 rounded-xl border border-purple-500/30 hover:border-purple-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-mono-display text-white">{stock.symbol}</h3>
          <p className="text-sm text-gray-400">{stock.name || 'Stock'}</p>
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
          <p className="font-mono-display text-xl md:text-2xl text-purple-400">
            {formattedPrice}
          </p>
        </div>

        <div className={`${bgColor} rounded-lg p-3 border border-gray-700/50`}>
          <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">
            Mudança
          </p>
          <div className="flex justify-between items-center">
            <span className={`${changeColor} font-mono-display text-lg`}>
              {isPositive ? '+' : ''}
              {stock.change.toFixed(2)}
            </span>
            <span className={`${changeColor} font-mono text-sm`}>
              {isPositive ? '+' : ''}
              {stock.changePercent.toFixed(2)}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
