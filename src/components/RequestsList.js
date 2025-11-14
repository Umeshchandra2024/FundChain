import React from 'react';

const RequestsList = ({ 
  requests, 
  isManager, 
  onVote, 
  onMakePayment, 
  loading 
}) => {
  const handleVote = (requestId) => {
    onVote(requestId);
  };

  const handleMakePayment = (requestId) => {
    onMakePayment(requestId);
  };

  if (requests.length === 0) {
    return (
      <div className="requests-list">
        <h2>Spending Requests</h2>
        <p>No spending requests yet.</p>
      </div>
    );
  }

  return (
    <div className="requests-list">
      <h2>Spending Requests</h2>
      <div className="requests-grid">
        {requests.map((request) => (
          <div key={request.id} className="request-card">
            <div className="request-header">
              <h3>Request #{request.id}</h3>
              <span className={`status ${request.completed ? 'completed' : 'pending'}`}>
                {request.completed ? 'Completed' : 'Pending'}
              </span>
            </div>
            
            <div className="request-details">
              <p><strong>Description:</strong> {request.description}</p>
              <p><strong>Recipient:</strong> {request.recipient}</p>
              <p><strong>Amount:</strong> {request.value} ETH</p>
              <p><strong>Votes:</strong> {request.noOfVoters}</p>
            </div>

            <div className="request-actions">
              {!request.completed && (
                <button 
                  className="vote-btn"
                  onClick={() => handleVote(request.id)}
                  disabled={loading}
                >
                  Vote
                </button>
              )}
              
              {isManager && !request.completed && (
                <button 
                  className="payment-btn"
                  onClick={() => handleMakePayment(request.id)}
                  disabled={loading}
                >
                  Make Payment
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RequestsList;
