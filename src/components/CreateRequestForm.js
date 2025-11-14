import React, { useState } from 'react';

const CreateRequestForm = ({ onCreateRequest, loading }) => {
  const [description, setDescription] = useState('');
  const [recipient, setRecipient] = useState('');
  const [value, setValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (description && recipient && value) {
      onCreateRequest(description, recipient, value);
      setDescription('');
      setRecipient('');
      setValue('');
    } else {
      alert('Please fill in all fields');
    }
  };

  return (
    <div className="create-request-form">
      <h2>Create Spending Request</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="description">Description:</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe what this request is for..."
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="recipient">Recipient Address:</label>
          <input
            type="text"
            id="recipient"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            placeholder="0x..."
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="value">Amount (ETH):</label>
          <input
            type="number"
            id="value"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            step="0.001"
            min="0"
            placeholder="0.0"
            required
          />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? 'Processing...' : 'Create Request'}
        </button>
      </form>
    </div>
  );
};

export default CreateRequestForm;
