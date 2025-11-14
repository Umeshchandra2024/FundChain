import React from 'react';

const StatsPanel = ({ campaignData }) => {
  const progressPercentage = Math.min((parseFloat(campaignData.raisedAmount) / parseFloat(campaignData.target)) * 100, 100);
  
  // Format ETH values - preserve full decimal format
  const formatETH = (value) => {
    if (!value || value === '0') return '0';
    
    // If it's already a string, return as-is to preserve full decimal places
    if (typeof value === 'string') {
      return value;
    }
    
    // If it's a number, convert to string and preserve all decimal places
    const numValue = parseFloat(value);
    if (isNaN(numValue)) return String(value);
    
    // Convert to string to preserve all decimal places
    return String(value);
  };
  
  // Format deadline properly
  const formatDeadline = (deadline) => {
    if (!deadline) return 'Not set';
    if (typeof deadline === 'number') {
      return new Date(deadline * 1000).toLocaleDateString();
    }
    if (deadline instanceof Date) {
      return deadline.toLocaleDateString();
    }
    return 'Invalid date';
  };

  // Calculate time remaining
  const getTimeRemaining = (deadline) => {
    if (!deadline) return 'N/A';
    const now = new Date();
    const end = deadline instanceof Date ? deadline : new Date(deadline * 1000);
    const diff = end - now;
    
    if (diff <= 0) return 'Campaign Ended';
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (days > 0) return `${days}d ${hours}h remaining`;
    if (hours > 0) return `${hours}h ${minutes}m remaining`;
    return `${minutes}m remaining`;
  };

  return (
    <div className="stats-panel">
      <h2>📊 Campaign Statistics</h2>
      <div className="stats-grid">
        <div className="stat-item">
          <div className="stat-label">Target Amount</div>
          <div className="stat-value">{formatETH(campaignData.target)} ETH</div>
        </div>
        <div className="stat-item">
          <div className="stat-label">Amount Raised</div>
          <div className="stat-value">{formatETH(campaignData.raisedAmount)} ETH</div>
        </div>
        <div className="stat-item">
          <div className="stat-label">Minimum Contribution</div>
          <div className="stat-value">{formatETH(campaignData.minimumContribution)} ETH</div>
        </div>
        <div className="stat-item">
          <div className="stat-label">Contributors</div>
          <div className="stat-value">{campaignData.noOfContributors || 0}</div>
        </div>
        <div className="stat-item">
          <div className="stat-label">Deadline</div>
          <div className="stat-value">{formatDeadline(campaignData.deadline)}</div>
        </div>
        <div className="stat-item">
          <div className="stat-label">Time Remaining</div>
          <div className="stat-value" style={{ fontSize: '1.2rem' }}>
            {getTimeRemaining(campaignData.deadline)}
          </div>
        </div>
      </div>
      
      <div className="progress-section">
        <div className="progress-label">🎯 Progress: {progressPercentage.toFixed(2)}%</div>
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default StatsPanel;
