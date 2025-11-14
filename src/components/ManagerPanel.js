import React, { useState } from 'react';

const ManagerPanel = ({ onCreateRequest, requests, onMakePayment, loading, campaignData, contractBalance }) => {
  const [description, setDescription] = useState('');
  const [recipient, setRecipient] = useState('');
  const [value, setValue] = useState('');
  const [paymentErrorById, setPaymentErrorById] = useState({});
  const [createError, setCreateError] = useState('');

  const handleCreateRequest = async (e) => {
    e.preventDefault();
    setCreateError('');
    if (description && recipient && value) {
      const res = await onCreateRequest(description, recipient, value);
      if (res && res.ok === false && res.message) {
        setCreateError(res.message);
        return;
      }
      setDescription('');
      setRecipient('');
      setValue('');
    } else {
      setCreateError('Please fill in all fields');
    }
  };

  const handleClickPayment = async (id) => {
    setPaymentErrorById(prev => ({ ...prev, [id]: '' }));
    const res = await onMakePayment(id);
    if (res && res.ok === false && res.message) {
      setPaymentErrorById(prev => ({ ...prev, [id]: res.message }));
    }
  };

  return (
    <div className="manager-panel">
      <h2>⚙️ Manager Panel</h2>
      <div className="manager-summary" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '1rem',
        marginBottom: '1.5rem'
      }}>
        <div className="summary-item" style={{ background: 'rgba(0,255,195,0.05)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(0,255,195,0.2)'}}>
          <div style={{ color: '#b0b0b0', fontSize: '0.85rem', textTransform: 'uppercase' }}>Target</div>
          <div style={{ color: '#00ffc3', fontSize: '1.2rem', fontWeight: 700 }}>{campaignData?.target || 0} ETH</div>
        </div>
        <div className="summary-item" style={{ background: 'rgba(0,255,195,0.05)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(0,255,195,0.2)'}}>
          <div style={{ color: '#b0b0b0', fontSize: '0.85rem', textTransform: 'uppercase' }}>Total Raised</div>
          <div style={{ color: '#00ffc3', fontSize: '1.2rem', fontWeight: 700 }}>{campaignData?.raisedAmount || 0} ETH</div>
        </div>
        <div className="summary-item" style={{ background: 'rgba(0,255,195,0.05)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(0,255,195,0.2)'}}>
          <div style={{ color: '#b0b0b0', fontSize: '0.85rem', textTransform: 'uppercase' }}>Remaining Balance</div>
          <div style={{ color: '#00ffc3', fontSize: '1.2rem', fontWeight: 700 }}>{contractBalance} ETH</div>
        </div>
      </div>
      
      <div className="manager-sections">
        <div className="create-request-section">
          <h3>➕ Create Request</h3>
          <form onSubmit={handleCreateRequest}>
            <div className="form-group">
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Description"
                required
              />
            </div>
            <div className="form-group">
              <input
                type="text"
                value={recipient}
                onChange={(e) => setRecipient(e.target.value)}
                placeholder="Recipient Address"
                required
              />
            </div>
            <div className="form-group">
              <input
                type="number"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                step="0.001"
                min="0"
                placeholder="Amount (ETH)"
                required
              />
            </div>
            <button type="submit" disabled={loading}>
              {loading ? 'Processing...' : 'Create Request'}
            </button>
            {createError && (
              <div style={{ color: '#ef4444', marginTop: '0.5rem' }}>{createError}</div>
            )}
          </form>
        </div>

        <div className="make-payment-section">
          <h3>💳 Make Payment</h3>
          <div className="payment-requests">
            {requests.filter(req => !req.completed).map((request) => (
              <div key={request.id} className="payment-item">
                <div className="payment-info">
                  <span className="request-desc">{request.description}</span>
                  <span className="request-value">{request.value} ETH</span>
                  <span className="request-votes">{request.noOfVoters} votes</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <button 
                    className="payment-btn"
                    onClick={() => handleClickPayment(request.id)}
                    disabled={loading}
                  >
                    Make Payment
                  </button>
                  <span style={{ color: '#b0b0b0', fontSize: '0.85rem' }}>
                    Balance Left: {contractBalance} ETH
                  </span>
                  {paymentErrorById[request.id] && (
                    <span style={{ color: '#ef4444', fontSize: '0.9rem' }}>
                      {paymentErrorById[request.id]}
                    </span>
                  )}
                </div>
              </div>
            ))}
            {requests.filter(req => !req.completed).length === 0 && (
              <p style={{ color: '#b0b0b0' }}>No pending requests for payment.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManagerPanel;
