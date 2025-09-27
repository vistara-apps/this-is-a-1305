import React from 'react'
import { ArrowLeft, Home, TrendingUp, Users, Bell, Target } from 'lucide-react'

const AppShell = ({ children, currentView, onViewChange }) => {
  const navigationItems = [
    { id: 'dashboard', icon: Home, label: 'Dashboard' },
    { id: 'smart-money', icon: TrendingUp, label: 'Smart Money' },
    { id: 'narratives', icon: Target, label: 'Narratives' },
    { id: 'alerts', icon: Bell, label: 'Alerts' },
  ]

  const showBackButton = currentView !== 'dashboard'

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          {showBackButton && (
            <button
              onClick={() => onViewChange('dashboard')}
              className="p-2 rounded-lg bg-surface hover:bg-accent/20 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center">
              <Users className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-semibold">TokenPulse</h1>
          </div>
        </div>
        <div className="text-sm text-textSecondary">
          Web3 Insights
        </div>
      </div>

      {/* Main Content */}
      <main className="mb-20">
        {children}
      </main>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-surface/90 backdrop-blur-sm border-t border-accent/20">
        <div className="max-w-3xl mx-auto px-4">
          <nav className="flex justify-around py-3">
            {navigationItems.map((item) => {
              const Icon = item.icon
              const isActive = currentView === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => onViewChange(item.id)}
                  className={`flex flex-col items-center gap-1 py-2 px-3 rounded-lg transition-colors ${
                    isActive 
                      ? 'text-success bg-success/10' 
                      : 'text-textSecondary hover:text-textPrimary hover:bg-accent/10'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-xs">{item.label}</span>
                </button>
              )
            })}
          </nav>
        </div>
      </div>
    </div>
  )
}

export default AppShell