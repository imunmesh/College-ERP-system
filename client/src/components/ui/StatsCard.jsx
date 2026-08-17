import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const StatsCard = ({
  title,
  value,
  icon: Icon,
  trend = null,
  trendType = 'positive', // positive, negative, neutral
  description = null,
  color = 'indigo',
  className = ''
}) => {
  const colorMap = {
    indigo: {
      bg: 'bg-indigo-50 dark:bg-indigo-950/50',
      icon: 'text-indigo-600 dark:text-indigo-400',
      border: 'hover:border-indigo-300 dark:hover:border-indigo-800'
    },
    emerald: {
      bg: 'bg-emerald-50 dark:bg-emerald-950/50',
      icon: 'text-emerald-600 dark:text-emerald-400',
      border: 'hover:border-emerald-300 dark:hover:border-emerald-800'
    },
    amber: {
      bg: 'bg-amber-50 dark:bg-amber-950/50',
      icon: 'text-amber-600 dark:text-amber-400',
      border: 'hover:border-amber-300 dark:hover:border-amber-800'
    },
    blue: {
      bg: 'bg-blue-50 dark:bg-blue-950/50',
      icon: 'text-blue-600 dark:text-blue-400',
      border: 'hover:border-blue-300 dark:hover:border-blue-800'
    },
    purple: {
      bg: 'bg-purple-50 dark:bg-purple-950/50',
      icon: 'text-purple-600 dark:text-purple-400',
      border: 'hover:border-purple-300 dark:hover:border-purple-800'
    }
  };

  const selectedColor = colorMap[color] || colorMap.indigo;

  return (
    <div
      className={`relative overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 p-5 shadow-xs hover:shadow-md transition-all duration-300 ${selectedColor.border} ${className}`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {title}
          </p>
          <h3 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
            {value}
          </h3>
        </div>

        {Icon && (
          <div className={`p-3.5 rounded-xl ${selectedColor.bg} ${selectedColor.icon} transition-transform duration-300 hover:scale-110`}>
            <Icon className="h-6 w-6 shrink-0" />
          </div>
        )}
      </div>

      {(trend || description) && (
        <div className="mt-3 flex items-center gap-2 text-xs">
          {trend && (
            <span
              className={`inline-flex items-center gap-1 font-semibold px-2 py-0.5 rounded-md ${
                trendType === 'positive'
                  ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/80 dark:text-emerald-300'
                  : trendType === 'negative'
                  ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/80 dark:text-rose-300'
                  : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {trendType === 'positive' ? (
                <TrendingUp className="w-3.5 h-3.5" />
              ) : trendType === 'negative' ? (
                <TrendingDown className="w-3.5 h-3.5" />
              ) : null}
              {trend}
            </span>
          )}
          {description && (
            <span className="text-slate-500 dark:text-slate-400 font-medium">
              {description}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default StatsCard;
