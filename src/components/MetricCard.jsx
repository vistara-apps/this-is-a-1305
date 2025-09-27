import React from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'

const MetricCard = ({ title, value, change, icon: Icon, variant = 'default' }) => {
  const isPositive = change && change.startsWith('+')
  const isNegative = change && change.startsWith('-')
  
  const cardClass = variant === 'large' 
    ? 'bg-surface rounded-lg p-6 shadow-card'
    : 'bg-surface rounded-lg p-4 shadow-card'

  return (
    <div className={cardClass}>
      <div className="flex items-center justify-between mb-2">
        <p className="text-sm text-textSecondary">{title}</p>
        {Icon && <Icon className="w-4 h-4 text-textSecondary" />}
      </div>
      
      <div className="flex items-end justify-between">
        <div>
          <p className={`font-semibold ${variant === 'large' ? 'text-2xl' : 'text-lg'}`}>
            {value}
          </p>
          {change && (
            <div className="flex items-center gap-1 mt-1">
              {isPositive && <TrendingUp className="w-3 h-3 text-success" />}
              {isNegative && <TrendingDown className="w-3 h-3 text-danger" />}
              <span className={`text-xs ${
                isPositive ? 'text-success' : isNegative ? 'text-danger' : 'text-textSecondary'
              }`}>
                {change}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default MetricCard