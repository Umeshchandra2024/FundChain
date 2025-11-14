import React from 'react';

const CampaignInfo = ({ campaignData, isManager, onRefund, loading }) => {
  const normalizeDeadline = (deadline) => {
    if (!deadline) return null;
    if (deadline instanceof Date) return deadline;
    if (typeof deadline === 'number') return new Date(deadline * 1000);
    return null;
  };

  const formattedDeadline = (() => {
    const d = normalizeDeadline(campaignData.deadline);
    return d ? d.toLocaleDateString() : 'Not set';
  })();

  const deadlineDate = normalizeDeadline(campaignData.deadline);
  const isDeadlinePassed = deadlineDate ? new Date() > deadlineDate : false;
  const isTargetReached = parseFloat(campaignData.raisedAmount) >= parseFloat(campaignData.target);
  const canRefund = isDeadlinePassed && !isTargetReached;

  return (
    <div className="campaign-info">
      <h2>Campaign Information</h2>
      <div className="info-grid">
        <div className="info-item">
          <label>Manager:</label>
          <span>{campaignData.manager ? `${campaignData.manager.slice(0, 6)}...${campaignData.manager.slice(-4)}` : 'Loading...'}</span>
        </div>
        <div className="info-item">
          <label>Target:</label>
          <span>{campaignData.target} ETH</span>
        </div>
        <div className="info-item">
          <label>Raised:</label>
          <span>{campaignData.raisedAmount} ETH</span>
        </div>
        <div className="info-item">
          <label>Contributors:</label>
          <span>{campaignData.noOfContributors}</span>
        </div>
        <div className="info-item">
          <label>Minimum Contribution:</label>
          <span>{campaignData.minimumContribution} ETH</span>
        </div>
        <div className="info-item">
          <label>Deadline:</label>
          <span>{formattedDeadline}</span>
        </div>
      </div>
      
      <div className="progress-bar">
        <div 
          className="progress-fill" 
          style={{ 
            width: `${Math.min((parseFloat(campaignData.raisedAmount) / parseFloat(campaignData.target)) * 100, 100)}%` 
          }}
        ></div>
      </div>
      
      <div className="campaign-status">
        <p>Progress: {((parseFloat(campaignData.raisedAmount) / parseFloat(campaignData.target)) * 100).toFixed(2)}%</p>
        {isDeadlinePassed && (
          <p className={isTargetReached ? 'success' : 'error'}>
            {isTargetReached ? 'Campaign Successful!' : 'Campaign Failed - Refunds Available'}
          </p>
        )}
      </div>

      {canRefund && (
        <button 
          className="refund-btn" 
          onClick={onRefund}
          disabled={loading}
        >
          {loading ? 'Processing...' : 'Request Refund'}
        </button>
      )}
    </div>
  );
};

export default CampaignInfo;
