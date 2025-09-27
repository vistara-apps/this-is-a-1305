import React from 'react'

const Chart = ({ data, variant = 'line' }) => {
  if (!data || data.length === 0) {
    return (
      <div className="h-48 flex items-center justify-center text-textSecondary">
        <p>No chart data available</p>
      </div>
    )
  }

  // Simple line chart implementation
  const maxPrice = Math.max(...data.map(d => d.price))
  const minPrice = Math.min(...data.map(d => d.price))
  const priceRange = maxPrice - minPrice

  const getYPosition = (price) => {
    return ((maxPrice - price) / priceRange) * 150 + 20
  }

  const pathData = data.map((point, index) => {
    const x = (index / (data.length - 1)) * 280 + 20
    const y = getYPosition(point.price)
    return `${index === 0 ? 'M' : 'L'} ${x} ${y}`
  }).join(' ')

  return (
    <div className="h-48 relative">
      <svg className="w-full h-full" viewBox="0 0 320 190">
        {/* Grid lines */}
        {[0, 1, 2, 3, 4].map(i => (
          <line
            key={i}
            x1="20"
            y1={20 + i * 37.5}
            x2="300"
            y2={20 + i * 37.5}
            stroke="rgba(255, 255, 255, 0.1)"
            strokeWidth="1"
          />
        ))}
        
        {/* Chart line */}
        <path
          d={pathData}
          fill="none"
          stroke="rgb(34, 197, 94)"
          strokeWidth="2"
          className="transition-all duration-300"
        />
        
        {/* Fill area */}
        <path
          d={`${pathData} L 300 170 L 20 170 Z`}
          fill="url(#chartGradient)"
          opacity="0.3"
        />
        
        {/* Data points */}
        {data.map((point, index) => {
          const x = (index / (data.length - 1)) * 280 + 20
          const y = getYPosition(point.price)
          return (
            <circle
              key={index}
              cx={x}
              cy={y}
              r="3"
              fill="rgb(34, 197, 94)"
              className="hover:r-4 transition-all duration-200"
            />
          )
        })}
        
        {/* Gradient definition */}
        <defs>
          <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgb(34, 197, 94)" stopOpacity="0.3" />
            <stop offset="100%" stopColor="rgb(34, 197, 94)" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
      
      {/* Time labels */}
      <div className="flex justify-between px-5 mt-2 text-xs text-textSecondary">
        {data.map((point, index) => (
          <span key={index}>{point.time}</span>
        ))}
      </div>
    </div>
  )
}

export default Chart