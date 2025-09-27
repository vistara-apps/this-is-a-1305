import React, { useState, useEffect } from 'react'
import MetricCard from './MetricCard'
import TokenScoreBar from './TokenScoreBar'
import { TrendingUp, TrendingDown, DollarSign, Activity } from 'lucide-react'

const Dashboard = ({ onTokenSelect, onViewChange }) => {
  const [trendingTokens, setTrendingTokens] = useState([])
  const [marketOverview, setMarketOverview] = useState({
    totalMarketCap: '$2.1T',
    change24h: '+2.4%',
    totalVolume: '$89.2B',
    dominance: 'BTC 52.3%'
  })

  // Mock data for trending tokens
  useEffect(() => {
    const mockTokens = [
      {
        id: 'ethereum',
        symbol: 'ETH',
        name: 'Ethereum',
        price: '$3,234.56',
        change24h: '+5.2%',
        healthScore: 85,
        sentimentScore: 78,
        narrativeGrowthScore: 92,
        volume24h: '$12.4B',
        marketCap: '$389.2B'
      },
      {
        id: 'bitcoin',
        symbol: 'BTC',
        name: 'Bitcoin',
        price: '$67,892.34',
        change24h: '+3.1%',
        healthScore: 92,
        sentimentScore: 85,
        narrativeGrowthScore: 67,
        volume24h: '$18.7B',
        marketCap: '$1.34T'
      },
      {
        id: 'chainlink',
        symbol: 'LINK',
        name: 'Chainlink',
        price: '$14.67',
        change24h: '+8.9%',
        healthScore: 76,
        sentimentScore: 82,
        narrativeGrowthScore: 88,
        volume24h: '$987M',
        marketCap: '$8.6B'
      },
      {
        id: 'uniswap',
        symbol: 'UNI',
        name: 'Uniswap',
        price: '$7.23',
        change24h: '-2.1%',
        healthScore: 71,
        sentimentScore: 65,
        narrativeGrowthScore: 74,
        volume24h: '$456M',
        marketCap: '$4.3B'
      }
    ]
    setTrendingTokens(mockTokens)
  }, [])

  const handleTokenClick = (token) => {
    onTokenSelect(token)
    onViewChange('token-details')
  }

  return (
    <div className="space-y-6">
      {/* Market Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Market Cap"
          value={marketOverview.totalMarketCap}
          change={marketOverview.change24h}
          icon={DollarSign}
        />
        <MetricCard
          title="24h Volume"
          value={marketOverview.totalVolume}
          change="+12.3%"
          icon={Activity}
        />
        <MetricCard
          title="BTC Dominance"
          value="52.3%"
          change="-0.8%"
          icon={TrendingUp}
        />
        <MetricCard
          title="Active Narratives"
          value="23"
          change="+4"
          icon={Target}
        />
      </div>

      {/* Trending Tokens */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Trending Tokens</h2>
        <div className="space-y-3">
          {trendingTokens.map((token) => (
            <div
              key={token.id}
              onClick={() => handleTokenClick(token)}
              className="bg-surface rounded-lg p-4 cursor-pointer hover:bg-accent/10 transition-colors"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">{token.symbol}</span>
                  </div>
                  <div>
                    <h3 className="font-medium">{token.name}</h3>
                    <p className="text-sm text-textSecondary">{token.symbol}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold">{token.price}</p>
                  <p className={`text-sm ${
                    token.change24h.startsWith('+') ? 'text-success' : 'text-danger'
                  }`}>
                    {token.change24h}
                  </p>
                </div>
              </div>
              
              <TokenScoreBar 
                label="Health Score"
                score={token.healthScore}
                className="mb-2"
              />
              
              <div className="grid grid-cols-2 gap-4 mt-3 text-sm text-textSecondary">
                <div>
                  <span>Volume: </span>
                  <span className="text-textPrimary">{token.volume24h}</span>
                </div>
                <div>
                  <span>Market Cap: </span>
                  <span className="text-textPrimary">{token.marketCap}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={() => onViewChange('smart-money')}
          className="bg-surface rounded-lg p-4 text-left hover:bg-accent/10 transition-colors"
        >
          <TrendingUp className="w-6 h-6 text-success mb-2" />
          <h3 className="font-medium mb-1">Smart Money Flow</h3>
          <p className="text-sm text-textSecondary">Track whale movements</p>
        </button>
        
        <button
          onClick={() => onViewChange('narratives')}
          className="bg-surface rounded-lg p-4 text-left hover:bg-accent/10 transition-colors"
        >
          <Target className="w-6 h-6 text-blue-400 mb-2" />
          <h3 className="font-medium mb-1">Emerging Narratives</h3>
          <p className="text-sm text-textSecondary">Discover new trends</p>
        </button>
      </div>
    </div>
  )
}

export default Dashboard