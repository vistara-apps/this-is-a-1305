import React, { useState, useEffect } from 'react'
import { TrendingUp, Target, Flame, Star } from 'lucide-react'

const Narratives = ({ onBack }) => {
  const [narratives, setNarratives] = useState([])
  const [filter, setFilter] = useState('trending')

  useEffect(() => {
    // Mock narrative data
    const mockNarratives = [
      {
        id: 1,
        name: 'Real World Assets (RWA)',
        growthScore: 92,
        momentum: 'Hot',
        change24h: '+45%',
        description: 'Tokenization of real-world assets gaining massive traction',
        associatedTokens: ['ONDO', 'RWA', 'POLYX', 'TRU'],
        volume24h: '$2.3B',
        socialMentions: 15420,
        trendscore: 95
      },
      {
        id: 2,
        name: 'AI & Crypto Convergence',
        growthScore: 88,
        momentum: 'Rising',
        change24h: '+32%',
        description: 'AI integration with blockchain and crypto protocols',
        associatedTokens: ['FET', 'AGIX', 'OCEAN', 'TAO'],
        volume24h: '$1.8B',
        socialMentions: 12890,
        trendscore: 87
      },
      {
        id: 3,
        name: 'Modular Blockchain',
        growthScore: 76,
        momentum: 'Steady',
        change24h: '+18%',
        description: 'Scalable, modular blockchain architecture solutions',
        associatedTokens: ['TIA', 'MANTA', 'DYDX', 'AVAIL'],
        volume24h: '$1.2B',
        socialMentions: 8945,
        trendscore: 73
      },
      {
        id: 4,
        name: 'DePIN Networks',
        growthScore: 82,
        momentum: 'Hot',
        change24h: '+28%',
        description: 'Decentralized Physical Infrastructure Networks',
        associatedTokens: ['HNT', 'IOTX', 'DIMO', 'MOBILE'],
        volume24h: '$967M',
        socialMentions: 7234,
        trendscore: 81
      },
      {
        id: 5,
        name: 'Gaming & Metaverse',
        growthScore: 65,
        momentum: 'Cooling',
        change24h: '-5%',
        description: 'Gaming tokens and virtual world platforms',
        associatedTokens: ['IMX', 'SAND', 'MANA', 'AXS'],
        volume24h: '$543M',
        socialMentions: 5678,
        trendscore: 62
      }
    ]
    
    // Filter based on selected filter
    let filteredNarratives = [...mockNarratives]
    if (filter === 'trending') {
      filteredNarratives.sort((a, b) => b.trendscore - a.trendscore)
    } else if (filter === 'growth') {
      filteredNarratives.sort((a, b) => b.growthScore - a.growthScore)
    } else if (filter === 'volume') {
      filteredNarratives.sort((a, b) => 
        parseFloat(b.volume24h.replace(/[$BM]/g, '')) - parseFloat(a.volume24h.replace(/[$BM]/g, ''))
      )
    }
    
    setNarratives(filteredNarratives)
  }, [filter])

  const getMomentumColor = (momentum) => {
    switch (momentum) {
      case 'Hot':
        return 'text-danger bg-danger/20'
      case 'Rising':
        return 'text-success bg-success/20'
      case 'Steady':
        return 'text-warning bg-warning/20'
      case 'Cooling':
        return 'text-blue-400 bg-blue-400/20'
      default:
        return 'text-textSecondary bg-accent/20'
    }
  }

  const getMomentumIcon = (momentum) => {
    switch (momentum) {
      case 'Hot':
        return <Flame className="w-4 h-4" />
      case 'Rising':
        return <TrendingUp className="w-4 h-4" />
      case 'Steady':
        return <Target className="w-4 h-4" />
      case 'Cooling':
        return <Star className="w-4 h-4" />
      default:
        return <Target className="w-4 h-4" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold mb-2">Emerging Narratives</h1>
        <p className="text-textSecondary">Discover and track the next big Web3 trends</p>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto">
        {[
          { id: 'trending', label: 'Trending' },
          { id: 'growth', label: 'Growth Score' },
          { id: 'volume', label: 'Volume' },
          { id: 'social', label: 'Social Buzz' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
              filter === tab.id 
                ? 'bg-success text-black' 
                : 'bg-surface text-textSecondary hover:text-textPrimary'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Narratives List */}
      <div className="space-y-4">
        {narratives.map((narrative, index) => (
          <div
            key={narrative.id}
            className="bg-surface rounded-lg p-6 hover:bg-accent/5 transition-colors cursor-pointer"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="text-2xl font-bold text-textSecondary">
                  #{index + 1}
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-1">{narrative.name}</h3>
                  <p className="text-textSecondary text-sm">{narrative.description}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                <div className={`px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1 ${getMomentumColor(narrative.momentum)}`}>
                  {getMomentumIcon(narrative.momentum)}
                  {narrative.momentum}
                </div>
                <div className={`text-sm font-semibold ${
                  narrative.change24h.startsWith('+') ? 'text-success' : 'text-danger'
                }`}>
                  {narrative.change24h}
                </div>
              </div>
            </div>

            {/* Growth Score Bar */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm text-textSecondary">Growth Score</span>
                <span className="text-sm font-medium">{narrative.growthScore}/100</span>
              </div>
              <div className="w-full bg-accent/20 rounded-full h-2">
                <div
                  className="h-2 rounded-full bg-gradient-to-r from-success to-warning transition-all duration-300"
                  style={{ width: `${narrative.growthScore}%` }}
                />
              </div>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-3 gap-4 mb-4 text-sm">
              <div>
                <span className="text-textSecondary">24h Volume: </span>
                <span className="font-semibold">{narrative.volume24h}</span>
              </div>
              <div>
                <span className="text-textSecondary">Social Mentions: </span>
                <span className="font-semibold">{narrative.socialMentions.toLocaleString()}</span>
              </div>
              <div>
                <span className="text-textSecondary">Trend Score: </span>
                <span className="font-semibold">{narrative.trendscore}</span>
              </div>
            </div>

            {/* Associated Tokens */}
            <div>
              <p className="text-sm text-textSecondary mb-2">Associated Tokens:</p>
              <div className="flex flex-wrap gap-2">
                {narrative.associatedTokens.map((token) => (
                  <span
                    key={token}
                    className="px-3 py-1 bg-bg rounded-full text-sm font-medium hover:bg-accent/10 transition-colors cursor-pointer"
                  >
                    {token}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="bg-gradient-to-r from-success/20 to-blue-400/20 rounded-lg p-6 text-center">
        <h3 className="text-lg font-semibold mb-2">Stay Ahead of the Curve</h3>
        <p className="text-textSecondary mb-4">
          Get notified when new narratives emerge or existing ones gain momentum
        </p>
        <button className="bg-success text-black px-6 py-2 rounded-lg font-medium hover:bg-success/90 transition-colors">
          Enable Narrative Alerts
        </button>
      </div>
    </div>
  )
}

export default Narratives