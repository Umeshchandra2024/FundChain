import React from 'react';
import Header from '../components/Header';
import StatsPanel from '../components/StatsPanel';
import ContributeForm from '../components/ContributeForm';
import RequestsSection from '../components/RequestsSection';
import ManagerPanel from '../components/ManagerPanel';
import RefundSection from '../components/RefundSection';
import TransactionStatus from '../components/TransactionStatus';
import { useCrowdFunding } from '../hooks/useCrowdFunding';
import { PREVIEW_MODE } from '../config';

function Home() {
  const {
    account,
    campaignData,
    isManager,
    loading,
    requests,
    userContribution,
    transactionStatus,
    contractBalance,
    initializeContract,
    handleContribute,
    handleRefund,
    handleCreateRequest,
    handleVoteRequest,
    handleMakePayment
  } = useCrowdFunding();

  const isDeadlinePassed = PREVIEW_MODE ? false : new Date() > campaignData.deadline;
  const isTargetReached = PREVIEW_MODE ? true : (parseFloat(campaignData.raisedAmount) >= parseFloat(campaignData.target));
  const canRefund = PREVIEW_MODE ? true : (isDeadlinePassed && !isTargetReached && userContribution > 0);

  return (
    <div className="App">
      <Header 
        account={account}
        onConnect={initializeContract}
        loading={loading}
        showConnect={true}
      />

      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              <span className="leading">Leading Edge</span>
              <span className="highlight">Blockchain</span> Crowdfunding
              <span className="highlight">& Smart Contract</span> Platform
            </h1>
            <p className="hero-subtitle">Industry Leading Decentralized Funding Solution</p>
            {!account && (
              <button 
                className="hero-cta-btn" 
                onClick={initializeContract}
                disabled={loading}
              >
                {loading ? 'CONNECTING...' : 'CONNECT WALLET TO START'}
              </button>
            )}
            {account && (
              <p className="hero-info">✓ Wallet Connected: {account.slice(0, 10)}...</p>
            )}
          </div>
          <div className="hero-visual">
            <div className="hash-symbol-large">$</div>
          </div>
        </div>
        <div className="hero-gradient"></div>
      </section>

      <div className="container">
        {transactionStatus && (
          <TransactionStatus status={transactionStatus} />
        )}

        {account && <StatsPanel campaignData={campaignData} />}

        {!account && (
          <div className="stats-panel">
            <h2>🔗 Connect Your Wallet</h2>
            <p style={{ color: '#b0b0b0', textAlign: 'center' }}>
              Please connect your wallet to view campaign details and interact with the crowdfunding platform.
            </p>
          </div>
        )}

        {account && !isDeadlinePassed && (
          <ContributeForm 
            onContribute={handleContribute}
            minimumContribution={campaignData.minimumContribution}
            loading={loading}
            isDeadlinePassed={isDeadlinePassed}
          />
        )}

        {account && isTargetReached && (
          <RequestsSection 
            requests={requests}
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
            requests={requests}
            onMakePayment={handleMakePayment}
            loading={loading}
            campaignData={campaignData}
            contractBalance={contractBalance}
          />
        )}

        {account && canRefund && (
          <RefundSection 
            onRefund={handleRefund}
            loading={loading}
          />
        )}
      </div>
    </div>
  );
}

export default Home;


