import React from 'react';

const RequestsSection = ({ requests, onVote, loading }) => {
  if (requests.length === 0) {
    return (
      <div className="requests-section">
        <h2>📝 Spending Requests</h2>
        <p style={{ color: '#b0b0b0', textAlign: 'center' }}>
          No spending requests have been created yet. 
          The manager can create requests to propose spending allocations.
        </p>
      </div>
    );
  }

  return (
    <div className="requests-section">
      <h2>📝 Spending Requests</h2>
      <div className="requests-table-container">
        <table className="requests-table">
          <thead>
            <tr>
              <th>Description</th>
              <th>Value (ETH)</th>
              <th>Votes</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((request) => (
              <tr key={request.id}>
                <td>{request.description}</td>
                <td>{request.value}</td>
                <td>{request.noOfVoters}</td>
                <td>
                  <span className={`status ${request.completed ? 'completed' : 'pending'}`}>
                    {request.completed ? 'Completed' : 'Pending'}
                  </span>
                </td>
                <td>
                  {!request.completed && (
                    <button 
                      className="vote-btn"
                      onClick={() => onVote(request.id)}
                      disabled={loading}
                    >
                      Vote
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RequestsSection;
