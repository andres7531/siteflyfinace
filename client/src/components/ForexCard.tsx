import { ForexData } from '@/hooks/useFinancialData';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface ForexCardProps {
  forex: ForexData;
}

export function ForexCard({ forex }: ForexCardProps) {
  const isPositive = (forex.changePercent || 0) >= 0;
  const changeColor = isPositive ? 'text-green-400' : 'text-red-400';
  const bgColor = isPositive ? 'bg-green-500/10' : 'bg-red-500/10';

  return (
    <div className="glass p-4 md:p-6 rounded-xl border border-pink-500/30 hover:border-pink-400/50 transition-all duration-300 hover:shadow-lg hover:shadow-pink-500/20">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-mono-display text-white">{forex.pair}</h3>
          <p className="text-sm text-gray-400">Forex</p>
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
            Taxa
          </p>
          <p className="font-mono-display text-xl md:text-2xl text-pink-400">
            {forex.rate.toFixed(4)}
          </p>
        </div>

        {forex.changePercent !== undefined && (
          <div className={`${bgColor} rounded-lg p-3 border border-gray-700/50`}>
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">
              Mudança
            </p>
            <div className="flex justify-between items-center">
              <span className={`${changeColor} font-mono-display text-lg`}>
                {isPositive ? '+' : ''}
                {forex.change?.toFixed(4) || '0.0000'}
              </span>
              <span className={`${changeColor} font-mono text-sm`}>
                {isPositive ? '+' : ''}
                {forex.changePercent.toFixed(2)}%
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
