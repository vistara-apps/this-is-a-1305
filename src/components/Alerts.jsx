import React, { useState, useEffect } from 'react'
import AlertConfigurator from './AlertConfigurator'
import { Plus, Bell, BellOff, Edit3, Trash2, TrendingUp, DollarSign } from 'lucide-react'

const Alerts = ({ onBack }) => {
  const [alerts, setAlerts] = useState([])
  const [showConfigurator, setShowConfigurator] = useState(false)
  const [editingAlert, setEditingAlert] = useState(null)

  useEffect(() => {
    // Mock alerts data
    const mockAlerts = [
      {
        id: 1,
        tokenSymbol: 'ETH',
        tokenName: 'Ethereum',
        metricName: 'price',
        operator: 'above',
        threshold: 3500,
        currentValue: 3234.56,
        status: 'active',
        createdAt: '2024-01-15',
        lastTriggered: null
      },
      {
        id: 2,
        tokenSymbol: 'BTC',
        tokenName: 'Bitcoin',
        metricName: 'volume',
        operator: 'below',
        threshold: 15000000000,
        currentValue: 18700000000,
        status: 'active',
        createdAt: '2024-01-14',
        lastTriggered: null
      },
      {
        id: 3,
        tokenSymbol: 'LINK',
        tokenName: 'Chainlink',
        metricName: 'price',
        operator: 'above',
        threshold: 15,
        currentValue: 14.67,
        status: 'triggered',
        createdAt: '2024-01-12',
        lastTriggered: '2024-01-15T10:30:00Z'
      }
    ]
    setAlerts(mockAlerts)
  }, [])

  const handleCreateAlert = (alertData) => {
    const newAlert = {
      id: Date.now(),
      ...alertData,
      status: 'active',
      createdAt: new Date().toISOString().split('T')[0],
      lastTriggered: null
    }
    setAlerts([...alerts, newAlert])
    setShowConfigurator(false)
  }

  const handleEditAlert = (alertData) => {
    setAlerts(alerts.map(alert => 
      alert.id === editingAlert.id 
        ? { ...alert, ...alertData }
        : alert
    ))
    setEditingAlert(null)
    setShowConfigurator(false)
  }

  const handleDeleteAlert = (alertId) => {
    setAlerts(alerts.filter(alert => alert.id !== alertId))
  }

  const toggleAlertStatus = (alertId) => {
    setAlerts(alerts.map(alert => 
      alert.id === alertId 
        ? { ...alert, status: alert.status === 'active' ? 'paused' : 'active' }
        : alert
    ))
  }

  const formatThreshold = (threshold, metricName) => {
    if (metricName === 'price') {
      return `$${threshold.toLocaleString()}`
    }
    if (metricName === 'volume') {
      return `$${(threshold / 1000000000).toFixed(1)}B`
    }
    return threshold.toString()
  }

  const formatCurrentValue = (value, metricName) => {
    if (metricName === 'price') {
      return `$${value.toLocaleString()}`
    }
    if (metricName === 'volume') {
      return `$${(value / 1000000000).toFixed(1)}B`
    }
    return value.toString()
  }

  const getAlertIcon = (metricName) => {
    return metricName === 'price' ? DollarSign : TrendingUp
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'text-success'
      case 'triggered':
        return 'text-warning'
      case 'paused':
        return 'text-textSecondary'
      default:
        return 'text-textSecondary'
    }
  }

  const getStatusBg = (status) => {
    switch (status) {
      case 'active':
        return 'bg-success/20'
      case 'triggered':
        return 'bg-warning/20'
      case 'paused':
        return 'bg-textSecondary/20'
      default:
        return 'bg-textSecondary/20'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold mb-2">Price Alerts</h1>
          <p className="text-textSecondary">Stay informed with custom token alerts</p>
        </div>
        <button
          onClick={() => setShowConfigurator(true)}
          className="flex items-center gap-2 bg-success text-black px-4 py-2 rounded-lg font-medium hover:bg-success/90 transition-colors"
        >
          <Plus className="w-4 h-4" />
          New Alert
        </button>
      </div>

      {/* Alert Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-surface rounded-lg p-4">
          <p className="text-textSecondary text-sm mb-1">Active Alerts</p>
          <p className="text-2xl font-bold text-success">
            {alerts.filter(a => a.status === 'active').length}
          </p>
        </div>
        <div className="bg-surface rounded-lg p-4">
          <p className="text-textSecondary text-sm mb-1">Triggered Today</p>
          <p className="text-2xl font-bold text-warning">
            {alerts.filter(a => a.status === 'triggered').length}
          </p>
        </div>
        <div className="bg-surface rounded-lg p-4">
          <p className="text-textSecondary text-sm mb-1">Total Alerts</p>
          <p className="text-2xl font-bold">{alerts.length}</p>
        </div>
      </div>

      {/* Alerts List */}
      <div className="space-y-4">
        {alerts.length === 0 ? (
          <div className="bg-surface rounded-lg p-8 text-center">
            <Bell className="w-12 h-12 text-textSecondary mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No alerts yet</h3>
            <p className="text-textSecondary mb-4">
              Create your first alert to get notified about important price movements
            </p>
            <button
              onClick={() => setShowConfigurator(true)}
              className="bg-success text-black px-6 py-2 rounded-lg font-medium hover:bg-success/90 transition-colors"
            >
              Create Alert
            </button>
          </div>
        ) : (
          alerts.map((alert) => {
            const Icon = getAlertIcon(alert.metricName)
            return (
              <div
                key={alert.id}
                className="bg-surface rounded-lg p-6 hover:bg-accent/5 transition-colors"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full gradient-bg flex items-center justify-center">
                      <span className="text-white font-bold text-sm">{alert.tokenSymbol}</span>
                    </div>
                    <div>
                      <h3 className="font-semibold">{alert.tokenName}</h3>
                      <p className="text-sm text-textSecondary capitalize">
                        {alert.metricName} {alert.operator} {formatThreshold(alert.threshold, alert.metricName)}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <div className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(alert.status)} ${getStatusBg(alert.status)}`}>
                      {alert.status}
                    </div>
                    <button
                      onClick={() => toggleAlertStatus(alert.id)}
                      className="p-2 rounded-lg hover:bg-accent/10 transition-colors"
                    >
                      {alert.status === 'active' ? (
                        <Bell className="w-4 h-4 text-success" />
                      ) : (
                        <BellOff className="w-4 h-4 text-textSecondary" />
                      )}
                    </button>
                    <button
                      onClick={() => {
                        setEditingAlert(alert)
                        setShowConfigurator(true)
                      }}
                      className="p-2 rounded-lg hover:bg-accent/10 transition-colors"
                    >
                      <Edit3 className="w-4 h-4 text-textSecondary" />
                    </button>
                    <button
                      onClick={() => handleDeleteAlert(alert.id)}
                      className="p-2 rounded-lg hover:bg-danger/10 transition-colors"
                    >
                      <Trash2 className="w-4 h-4 text-danger" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-textSecondary">Current Value: </span>
                    <span className="font-semibold">
                      {formatCurrentValue(alert.currentValue, alert.metricName)}
                    </span>
                  </div>
                  <div>
                    <span className="text-textSecondary">Created: </span>
                    <span className="font-semibold">{alert.createdAt}</span>
                  </div>
                </div>

                {alert.lastTriggered && (
                  <div className="mt-2 text-sm">
                    <span className="text-textSecondary">Last triggered: </span>
                    <span className="font-semibold">
                      {new Date(alert.lastTriggered).toLocaleDateString()}
                    </span>
                  </div>
                )}
              </div>
            )
          })
        )}
      </div>

      {/* Alert Configurator Modal */}
      {showConfigurator && (
        <AlertConfigurator
          alert={editingAlert}
          onSave={editingAlert ? handleEditAlert : handleCreateAlert}
          onCancel={() => {
            setShowConfigurator(false)
            setEditingAlert(null)
          }}
        />
      )}
    </div>
  )
}

export default Alerts