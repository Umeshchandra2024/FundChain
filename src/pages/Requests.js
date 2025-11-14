import React, { useEffect } from 'react';
import Header from '../components/Header';
import StatsPanel from '../components/StatsPanel';
import RequestsSection from '../components/RequestsSection';
import ManagerPanel from '../components/ManagerPanel';
import TransactionStatus from '../components/TransactionStatus';
import { useCrowdFunding } from '../hooks/useCrowdFunding';
import { PREVIEW_MODE } from '../config';

function Requests() {
  const {
    account,
    campaignData,
    isManager,
    loading,
    requests,
    transactionStatus,
    initializeContract,
    loadCampaignData,
    handleVoteRequest,
    handleCreateRequest,
    handleMakePayment
  } = useCrowdFunding();

  const isTargetReached = PREVIEW_MODE ? true : (parseFloat(campaignData.raisedAmount) >= parseFloat(campaignData.target));

  useEffect(() => {
    if (account) {
      loadCampaignData();
    }
  }, [account, loadCampaignData]);

  const displayedRequests = (PREVIEW_MODE && requests.length === 0)
    ? [
        { id: 0, description: 'Buy equipment', recipient: '0x0000...DEMO', value: '1.0', noOfVoters: 0, completed: false },
        { id: 1, description: 'Marketing budget', recipient: '0x0000...DEMO', value: '0.5', noOfVoters: 0, completed: false }
      ]
    : requests;

  return (
    <div className="App">
      <Header account={account} onConnect={initializeContract} loading={loading} showConnect={!account} />
      <div className="container">
        {transactionStatus && <TransactionStatus status={transactionStatus} />}
        {account && <StatsPanel campaignData={campaignData} />}

        {account && isTargetReached && (
          <RequestsSection 
            requests={displayedRequests}
            onVote={handleVoteRequest}
            loading={loading}
          />
        )}
        {account && !isTargetReached && (
          <div className="requests-section">
            <h2>📝 Spending Requests</h2>
            <p style={{ color: '#b0b0b0', textAlign: 'center' }}>
              Voting section will be available once the fundraising target is reached.
            </p>
          </div>
        )}

        {account && (PREVIEW_MODE ? true : isManager) && (
          <ManagerPanel 
            onCreateRequest={handleCreateRequest}
            requests={displayedRequests}
            onMakePayment={handleMakePayment}
            loading={loading}
          />
        )}
      </div>
    </div>
  );
}

export default Requests;


