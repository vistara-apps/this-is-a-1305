import React from 'react'

const TokenScoreBar = ({ label, score, className = '' }) => {
  const getScoreColor = (score) => {
    if (score >= 80) return 'bg-success'
    if (score >= 60) return 'bg-warning'
    return 'bg-danger'
  }

  const getScoreLabel = (score) => {
    if (score >= 80) return 'Excellent'
    if (score >= 60) return 'Good'
    if (score >= 40) return 'Fair'
    return 'Poor'
  }

  return (
    <div className={`${className}`}>
      <div className="flex items-center justify-between mb-1">
        <span className="text-sm text-textSecondary">{label}</span>
        <span className="text-sm font-medium">{score}/100 • {getScoreLabel(score)}</span>
      </div>
      <div className="w-full bg-accent/20 rounded-full h-2">
        <div
          className={`h-2 rounded-full transition-all duration-300 ${getScoreColor(score)}`}
          style={{ width: `${score}%` }}
        />
      </div>
    </div>
  )
}

export default TokenScoreBar