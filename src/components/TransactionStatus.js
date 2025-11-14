import React from 'react';

const TransactionStatus = ({ status }) => {
  if (!status) return null;

  const { type, message, txHash, isError } = status;

  return (
    <div className={`transaction-status ${isError ? 'error' : 'success'}`}>
      <div className="status-icon">
        {isError ? '❌' : '✓'}
      </div>
      <div className="status-content">
        <div className="status-title">
          {isError ? 'Transaction Failed' : 'Transaction Successful'}
        </div>
        <div className="status-message">{message}</div>
        {txHash && (
          <a 
            href={`https://sepolia.etherscan.io/tx/${txHash}`}
            target="_blank"
            rel="noopener noreferrer"
            className="tx-link"
          >
            View on Etherscan: {txHash.slice(0, 10)}...
          </a>
        )}
      </div>
    </div>
  );
};

export default TransactionStatus;

