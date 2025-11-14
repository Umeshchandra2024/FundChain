import React from 'react';
import Header from '../components/Header';
import { useCrowdFunding } from '../hooks/useCrowdFunding';

function Campaigns() {
  const { account, loading, initializeContract } = useCrowdFunding();

  return (
    <div className="App">
      <Header account={account} onConnect={initializeContract} loading={loading} showConnect={false} />
      <div className="container">
        <div className="stats-panel">
          <h2>Campaigns</h2>
          <p style={{ color: '#b0b0b0', textAlign: 'center' }}>
            Listing of campaigns can be implemented here.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Campaigns;


