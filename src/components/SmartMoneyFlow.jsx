import React, { useState, useEffect } from 'react'
import MetricCard from './MetricCard'
import { TrendingUp, TrendingDown, DollarSign, ArrowUpRight, ArrowDownLeft } from 'lucide-react'

const SmartMoneyFlow = ({ onBack }) => {
  const [smartMoneyData, setSmartMoneyData] = useState([])
  const [timeframe, setTimeframe] = useState('24h')

  useEffect(() => {
    // Mock smart money flow data
    const mockData = [
      {
        id: 1,
        type: 'buy',
        token: 'ETH',
        amount: '2,500 ETH',
        usdValue: '$8.1M',
        wallet: '0x1234...5678',
        walletType: 'Whale',
        timestamp: '2 hours ago',
        impact: 'High'
      },
      {
        id: 2,
        type: 'sell',
        token: 'LINK',
        amount: '150K LINK',
        usdValue: '$2.2M',
        wallet: '0x9876...4321',
        walletType: 'Institution',
        timestamp: '4 hours ago',
        impact: 'Medium'
      },
      {
        id: 3,
        type: 'buy',
        token: 'UNI',
        amount: '500K UNI',
        usdValue: '$3.6M',
        wallet: '0x5555...8888',
        walletType: 'Whale',
        timestamp: '6 hours ago',
        impact: 'High'
      },
      {
        id: 4,
        type: 'buy',
        token: 'BTC',
        amount: '45 BTC',
        usdValue: '$3.1M',
        wallet: '0x7777...9999',
        walletType: 'Fund',
        timestamp: '8 hours ago',
        impact: 'Medium'
      }
    ]
    setSmartMoneyData(mockData)
  }, [timeframe])

  const getTotalFlowMetrics = () => {
    const totalInflow = smartMoneyData
      .filter(item => item.type === 'buy')
      .reduce((sum, item) => sum + parseFloat(item.usdValue.replace(/[$M]/g, '')), 0)
    
    const totalOutflow = smartMoneyData
      .filter(item => item.type === 'sell')
      .reduce((sum, item) => sum + parseFloat(item.usdValue.replace(/[$M]/g, '')), 0)

    return { totalInflow, totalOutflow, netFlow: totalInflow - totalOutflow }
  }

  const { totalInflow, totalOutflow, netFlow } = getTotalFlowMetrics()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold mb-2">Smart Money Flow</h1>
        <p className="text-textSecondary">Track significant movements by whales and institutions</p>
      </div>

      {/* Timeframe Selector */}
      <div className="flex gap-2">
        {['1h', '24h', '7d', '30d'].map((period) => (
          <button
            key={period}
            onClick={() => setTimeframe(period)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              timeframe === period 
                ? 'bg-success text-black' 
                : 'bg-surface text-textSecondary hover:text-textPrimary'
            }`}
          >
            {period}
          </button>
        ))}
      </div>

      {/* Flow Metrics */}
      <div className="grid grid-cols-3 gap-4">
        <MetricCard
          title="Total Inflow"
          value={`$${totalInflow.toFixed(1)}M`}
          change="+15.3%"
          icon={TrendingUp}
        />
        <MetricCard
          title="Total Outflow"
          value={`$${totalOutflow.toFixed(1)}M`}
          change="-8.2%"
          icon={TrendingDown}
        />
        <MetricCard
          title="Net Flow"
          value={`$${netFlow.toFixed(1)}M`}
          change={netFlow > 0 ? '+12.1%' : '-5.4%'}
          icon={DollarSign}
        />
      </div>

      {/* Smart Money Transactions */}
      <div className="bg-surface rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Recent Transactions</h2>
        <div className="space-y-4">
          {smartMoneyData.map((transaction) => (
            <div
              key={transaction.id}
              className="flex items-center justify-between p-4 bg-bg rounded-lg hover:bg-accent/5 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className={`p-2 rounded-lg ${
                  transaction.type === 'buy' 
                    ? 'bg-success/20 text-success' 
                    : 'bg-danger/20 text-danger'
                }`}>
                  {transaction.type === 'buy' ? (
                    <ArrowUpRight className="w-5 h-5" />
                  ) : (
                    <ArrowDownLeft className="w-5 h-5" />
                  )}
                </div>
                
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-lg">
                      {transaction.type === 'buy' ? 'Bought' : 'Sold'}
                    </span>
                    <span className="font-bold text-success">{transaction.amount}</span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-textSecondary">
                    <span>{transaction.walletType}: {transaction.wallet}</span>
                    <span>{transaction.timestamp}</span>
                  </div>
                </div>
              </div>
              
              <div className="text-right">
                <p className="font-semibold text-lg">{transaction.usdValue}</p>
                <p className={`text-sm px-2 py-1 rounded-full ${
                  transaction.impact === 'High' 
                    ? 'bg-danger/20 text-danger' 
                    : 'bg-warning/20 text-warning'
                }`}>
                  {transaction.impact} Impact
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Top Movers */}
      <div className="bg-surface rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Top Smart Money Targets</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {['ETH', 'BTC', 'LINK', 'UNI'].map((token, index) => {
            const isPositive = index % 2 === 0
            return (
              <div key={token} className="p-4 bg-bg rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold">{token}</span>
                  <span className={`text-sm ${isPositive ? 'text-success' : 'text-danger'}`}>
                    {isPositive ? '+' : '-'}{(Math.random() * 10 + 5).toFixed(1)}%
                  </span>
                </div>
                <p className="text-sm text-textSecondary">
                  Net flow: {isPositive ? '+' : '-'}${(Math.random() * 5 + 1).toFixed(1)}M
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default SmartMoneyFlow