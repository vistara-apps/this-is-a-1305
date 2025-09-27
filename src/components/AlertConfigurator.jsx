import React, { useState, useEffect } from 'react'
import { X } from 'lucide-react'

const AlertConfigurator = ({ alert, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    tokenSymbol: '',
    tokenName: '',
    metricName: 'price',
    operator: 'above',
    threshold: '',
    currentValue: 0
  })

  const tokens = [
    { symbol: 'BTC', name: 'Bitcoin', currentPrice: 67892.34 },
    { symbol: 'ETH', name: 'Ethereum', currentPrice: 3234.56 },
    { symbol: 'LINK', name: 'Chainlink', currentPrice: 14.67 },
    { symbol: 'UNI', name: 'Uniswap', currentPrice: 7.23 },
    { symbol: 'MATIC', name: 'Polygon', currentPrice: 0.89 },
    { symbol: 'ADA', name: 'Cardano', currentPrice: 0.45 }
  ]

  useEffect(() => {
    if (alert) {
      setFormData({
        tokenSymbol: alert.tokenSymbol,
        tokenName: alert.tokenName,
        metricName: alert.metricName,
        operator: alert.operator,
        threshold: alert.threshold.toString(),
        currentValue: alert.currentValue
      })
    }
  }, [alert])

  const handleTokenChange = (symbol) => {
    const selectedToken = tokens.find(t => t.symbol === symbol)
    if (selectedToken) {
      setFormData({
        ...formData,
        tokenSymbol: selectedToken.symbol,
        tokenName: selectedToken.name,
        currentValue: selectedToken.currentPrice
      })
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.tokenSymbol || !formData.threshold) {
      return
    }

    onSave({
      ...formData,
      threshold: parseFloat(formData.threshold)
    })
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-semibold">
            {alert ? 'Edit Alert' : 'Create New Alert'}
          </h3>
          <button
            onClick={onCancel}
            className="p-2 rounded-lg hover:bg-accent/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Token Selection */}
          <div>
            <label className="block text-sm font-medium text-textSecondary mb-2">
              Select Token
            </label>
            <select
              value={formData.tokenSymbol}
              onChange={(e) => handleTokenChange(e.target.value)}
              className="w-full bg-bg rounded-lg px-3 py-2 border border-accent/20 focus:border-success outline-none text-textPrimary"
              required
            >
              <option value="">Choose a token...</option>
              {tokens.map((token) => (
                <option key={token.symbol} value={token.symbol}>
                  {token.name} ({token.symbol}) - ${token.currentPrice}
                </option>
              ))}
            </select>
          </div>

          {/* Metric Type */}
          <div>
            <label className="block text-sm font-medium text-textSecondary mb-2">
              Alert Type
            </label>
            <select
              value={formData.metricName}
              onChange={(e) => setFormData({ ...formData, metricName: e.target.value })}
              className="w-full bg-bg rounded-lg px-3 py-2 border border-accent/20 focus:border-success outline-none text-textPrimary"
            >
              <option value="price">Price Alert</option>
              <option value="volume">Volume Alert</option>
              <option value="marketCap">Market Cap Alert</option>
            </select>
          </div>

          {/* Operator */}
          <div>
            <label className="block text-sm font-medium text-textSecondary mb-2">
              Condition
            </label>
            <select
              value={formData.operator}
              onChange={(e) => setFormData({ ...formData, operator: e.target.value })}
              className="w-full bg-bg rounded-lg px-3 py-2 border border-accent/20 focus:border-success outline-none text-textPrimary"
            >
              <option value="above">Goes Above</option>
              <option value="below">Goes Below</option>
              <option value="equals">Equals</option>
            </select>
          </div>

          {/* Threshold */}
          <div>
            <label className="block text-sm font-medium text-textSecondary mb-2">
              Target Value
            </label>
            <input
              type="number"
              step="0.01"
              value={formData.threshold}
              onChange={(e) => setFormData({ ...formData, threshold: e.target.value })}
              placeholder={`Enter ${formData.metricName} value...`}
              className="w-full bg-bg rounded-lg px-3 py-2 border border-accent/20 focus:border-success outline-none text-textPrimary"
              required
            />
            {formData.tokenSymbol && formData.metricName === 'price' && (
              <p className="text-xs text-textSecondary mt-1">
                Current price: ${formData.currentValue?.toLocaleString()}
              </p>
            )}
          </div>

          {/* Current Value Display */}
          {formData.tokenSymbol && (
            <div className="bg-bg rounded-lg p-3">
              <h4 className="text-sm font-medium mb-2">Alert Preview</h4>
              <p className="text-sm text-textSecondary">
                Notify me when <span className="text-textPrimary font-medium">{formData.tokenName}</span> {formData.metricName} goes{' '}
                <span className="text-textPrimary font-medium">{formData.operator}</span>{' '}
                <span className="text-success font-medium">
                  {formData.metricName === 'price' ? '$' : ''}{formData.threshold}
                </span>
              </p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 py-2 px-4 rounded-lg border border-accent/20 hover:bg-accent/10 transition-colors text-textPrimary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!formData.tokenSymbol || !formData.threshold}
              className="flex-1 py-2 px-4 rounded-lg bg-success text-black font-medium hover:bg-success/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {alert ? 'Update Alert' : 'Create Alert'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AlertConfigurator