import React, { useState } from 'react'
import AppShell from './components/AppShell'
import Dashboard from './components/Dashboard'
import TokenDetails from './components/TokenDetails'
import SmartMoneyFlow from './components/SmartMoneyFlow'
import Narratives from './components/Narratives'
import Alerts from './components/Alerts'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [selectedToken, setSelectedToken] = useState(null)

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard onTokenSelect={setSelectedToken} onViewChange={setCurrentView} />
      case 'token-details':
        return <TokenDetails token={selectedToken} onBack={() => setCurrentView('dashboard')} />
      case 'smart-money':
        return <SmartMoneyFlow onBack={() => setCurrentView('dashboard')} />
      case 'narratives':
        return <Narratives onBack={() => setCurrentView('dashboard')} />
      case 'alerts':
        return <Alerts onBack={() => setCurrentView('dashboard')} />
      default:
        return <Dashboard onTokenSelect={setSelectedToken} onViewChange={setCurrentView} />
    }
  }

  return (
    <div className="min-h-screen bg-bg text-textPrimary">
      <AppShell currentView={currentView} onViewChange={setCurrentView}>
        {renderCurrentView()}
      </AppShell>
    </div>
  )
}

export default App