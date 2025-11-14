import React from 'react';
import Header from '../components/Header';
import StatsPanel from '../components/StatsPanel';
import ContributeForm from '../components/ContributeForm';
import TransactionStatus from '../components/TransactionStatus';
import { useCrowdFunding } from '../hooks/useCrowdFunding';
import { PREVIEW_MODE } from '../config';

function Contribute() {
  const {
    account,
    campaignData,
    loading,
    transactionStatus,
    initializeContract,
    handleContribute
  } = useCrowdFunding();

  const isDeadlinePassed = PREVIEW_MODE ? false : (new Date() > campaignData.deadline);

  return (
    <div className="App">
      <Header account={account} onConnect={initializeContract} loading={loading} showConnect={false} />
      <div className="container">
        {transactionStatus && <TransactionStatus status={transactionStatus} />}
        {account && <StatsPanel campaignData={campaignData} />}
        {account && !isDeadlinePassed && (
          <ContributeForm 
            onContribute={handleContribute}
            minimumContribution={campaignData.minimumContribution}
            loading={loading}
          />
        )}
        {!account && (
          <div className="stats-panel">
            <h2>🔗 Connect Your Wallet</h2>
            <p style={{ color: '#b0b0b0', textAlign: 'center' }}>
              Please connect your wallet to contribute.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Contribute;


