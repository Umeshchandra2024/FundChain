import React, { useState } from 'react';

const ContributeForm = ({ onContribute, minimumContribution, loading, isDeadlinePassed = false }) => {
  const [amount, setAmount] = useState('');
  const [inlineError, setInlineError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const numericAmount = parseFloat(amount);
    const min = parseFloat(minimumContribution);

    if (isDeadlinePassed) {
      setInlineError('Deadline has passed');
      return;
    }

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setInlineError('Amount must be greater than 0');
      return;
    }

    if (numericAmount < min) {
      setInlineError(`Minimum contribution is ${minimumContribution} ETH`);
      return;
    }

    if (parseFloat(amount) >= parseFloat(minimumContribution)) {
      setInlineError('');
      const res = await onContribute(amount);
      if (res && res.ok === false && res.message) {
        setInlineError(res.message);
      }
      setAmount('');
    }
  };

  return (
    <div className="contribute-form">
      <h2>💎 Contribute to Campaign</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            step="any"
            placeholder={`Minimum: ${minimumContribution} ETH`}
          />
        </div>
        {inlineError && (
          <p style={{ color: '#ef4444', marginTop: '-0.5rem', marginBottom: '0.5rem' }}>{inlineError}</p>
        )}
        <button type="submit" disabled={loading || !amount || isDeadlinePassed}>
          {loading ? 'Processing...' : 'Send Ether'}
        </button>
      </form>
    </div>
  );
};

export default ContributeForm;
