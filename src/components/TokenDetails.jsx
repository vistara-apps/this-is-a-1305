import React, { useState } from 'react'
import MetricCard from './MetricCard'
import TokenScoreBar from './TokenScoreBar'
import Chart from './Chart'
import { Star, StarOff, Bell, TrendingUp, DollarSign, Activity, Users } from 'lucide-react'

const TokenDetails = ({ token, onBack }) => {
  const [isWatchlisted, setIsWatchlisted] = useState(false)
  const [showAlertModal, setShowAlertModal] = useState(false)

  if (!token) {
    return (
      <div className="text-center py-8">
        <p className="text-textSecondary">No token selected</p>
      </div>
    )
  }

  // Mock chart data
  const chartData = [
    { time: '00:00', price: 3100 },
    { time: '04:00', price: 3150 },
    { time: '08:00', price: 3080 },
    { time: '12:00', price: 3200 },
    { time: '16:00', price: 3180 },
    { time: '20:00', price: 3234 },
  ]

  return (
    <div className="space-y-6">
      {/* Token Header */}
      <div className="bg-surface rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full gradient-bg flex items-center justify-center">
              <span className="text-white font-bold">{token.symbol}</span>
            </div>
            <div>
              <h1 className="text-2xl font-semibold">{token.name}</h1>
              <p className="text-textSecondary">{token.symbol}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsWatchlisted(!isWatchlisted)}
              className="p-2 rounded-lg bg-accent/10 hover:bg-accent/20 transition-colors"
            >
              {isWatchlisted ? (
                <Star className="w-5 h-5 text-warning fill-current" />
              ) : (
                <StarOff className="w-5 h-5 text-textSecondary" />
              )}
            </button>
            <button
              onClick={() => setShowAlertModal(true)}
              className="p-2 rounded-lg bg-accent/10 hover:bg-accent/20 transition-colors"
            >
              <Bell className="w-5 h-5 text-textSecondary" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <p className="text-3xl font-bold">{token.price}</p>
            <p className={`text-lg ${
              token.change24h.startsWith('+') ? 'text-success' : 'text-danger'
            }`}>
              {token.change24h} (24h)
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm text-textSecondary">Market Cap</p>
            <p className="text-lg font-semibold">{token.marketCap}</p>
          </div>
        </div>

        <div className="space-y-3">
          <TokenScoreBar 
            label="Overall Health Score"
            score={token.healthScore}
          />
          <TokenScoreBar 
            label="Sentiment Score"
            score={token.sentimentScore}
          />
          <TokenScoreBar 
            label="Narrative Growth"
            score={token.narrativeGrowthScore}
          />
        </div>
      </div>

      {/* Price Chart */}
      <div className="bg-surface rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Price Chart (24h)</h2>
        <Chart data={chartData} />
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="24h Volume"
          value={token.volume24h}
          change="+15.2%"
          icon={Activity}
        />
        <MetricCard
          title="Market Cap"
          value={token.marketCap}
          change="+3.8%"
          icon={DollarSign}
        />
        <MetricCard
          title="Holders"
          value="1.2M"
          change="+2.1%"
          icon={Users}
        />
        <MetricCard
          title="Liquidity"
          value="$245M"
          change="+8.7%"
          icon={TrendingUp}
        />
      </div>

      {/* Recent Activity */}
      <div className="bg-surface rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Recent Smart Money Activity</h2>
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-accent/20 last:border-0">
              <div>
                <p className="font-medium">Whale Purchase</p>
                <p className="text-sm text-textSecondary">0x1234...5678</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-success">+2,500 {token.symbol}</p>
                <p className="text-sm text-textSecondary">2 hours ago</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Alert Modal */}
      {showAlertModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-lg p-6 w-full max-w-md">
            <h3 className="text-xl font-semibold mb-4">Set Price Alert</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-textSecondary mb-1">Alert Type</label>
                <select className="w-full bg-bg rounded-lg px-3 py-2 border border-accent/20 focus:border-success outline-none">
                  <option>Price Above</option>
                  <option>Price Below</option>
                  <option>Volume Spike</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-textSecondary mb-1">Target Price</label>
                <input
                  type="number"
                  placeholder="Enter price..."
                  className="w-full bg-bg rounded-lg px-3 py-2 border border-accent/20 focus:border-success outline-none"
                />
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowAlertModal(false)}
                  className="flex-1 py-2 px-4 rounded-lg border border-accent/20 hover:bg-accent/10 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setShowAlertModal(false)}
                  className="flex-1 py-2 px-4 rounded-lg bg-success text-black font-medium hover:bg-success/90 transition-colors"
                >
                  Set Alert
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default TokenDetails