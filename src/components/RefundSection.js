import React, { useState } from 'react';

const RefundSection = ({ onRefund, loading }) => {
  const [inlineError, setInlineError] = useState('');

  const handleClick = async () => {
    setInlineError('');
    const res = await onRefund();
    if (res && res.ok === false && res.message) {
      setInlineError(res.message);
    }
  };

  return (
    <div className="refund-section">
      <h2>💰 Refund</h2>
      <div className="refund-content">
        <p>The campaign deadline has passed and the target was not reached.</p>
        <p>Contributors can request a refund of their contributions.</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'center' }}>
          <button 
            className="refund-btn" 
            onClick={handleClick}
            disabled={loading}
          >
            {loading ? 'Processing...' : 'Request Refund'}
          </button>
          {inlineError && (
            <span style={{ color: '#ef4444' }}>{inlineError}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default RefundSection;
