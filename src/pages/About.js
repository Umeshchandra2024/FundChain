import React from 'react';
import Header from '../components/Header';
import { useCrowdFunding } from '../hooks/useCrowdFunding';

function About() {
  const { account, loading, initializeContract } = useCrowdFunding();
  return (
    <div className="App">
      <Header account={account} onConnect={initializeContract} loading={loading} showConnect={true} />
      
      <section className="hero-section" style={{ minHeight: '50vh', padding: '3rem' }}>
        <div className="hero-content" style={{ gridTemplateColumns: '1fr' }}>
          <div className="hero-text" style={{ textAlign: 'center' }}>
            <h1 className="hero-title" style={{ fontSize: '3rem' }}>
              About <span className="highlight">FundChain</span>
            </h1>
            <p className="hero-subtitle" style={{ fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto' }}>
              Revolutionizing crowdfunding through blockchain technology and smart contracts
            </p>
          </div>
        </div>
      </section>

      <div className="container">
        <div className="stats-panel">
          <h2>What is FundChain?</h2>
          <p style={{ color: '#b0b0b0', lineHeight: '1.8', marginBottom: '2rem' }}>
            FundChain is a decentralized crowdfunding platform built on blockchain technology. 
            Unlike traditional crowdfunding platforms, FundChain leverages smart contracts to ensure 
            transparency, security, and trust in every transaction. Our platform eliminates the need 
            for intermediaries, giving you direct control over your contributions and campaign funds.
          </p>
        </div>

        <div className="stats-panel">
          <h2>Key Features</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginTop: '1.5rem' }}>
            <div style={{ padding: '1.5rem', background: 'rgba(0, 255, 195, 0.05)', borderRadius: '15px', border: '1px solid rgba(0, 255, 195, 0.2)' }}>
              <h3 style={{ color: '#00ffc3', marginBottom: '1rem', fontSize: '1.3rem' }}>🔒 Secure & Transparent</h3>
              <p style={{ color: '#b0b0b0', lineHeight: '1.6' }}>
                All transactions are recorded on the blockchain, providing complete transparency 
                and immutability. Smart contracts ensure that funds are handled according to 
                predefined rules without any possibility of manipulation.
              </p>
            </div>

            <div style={{ padding: '1.5rem', background: 'rgba(0, 255, 195, 0.05)', borderRadius: '15px', border: '1px solid rgba(0, 255, 195, 0.2)' }}>
              <h3 style={{ color: '#00ffc3', marginBottom: '1rem', fontSize: '1.3rem' }}>🗳️ Democratic Voting</h3>
              <p style={{ color: '#b0b0b0', lineHeight: '1.6' }}>
                Contributors have the power to vote on spending requests. This democratic 
                approach ensures that funds are used in ways that align with the community's 
                interests and campaign goals.
              </p>
            </div>

            <div style={{ padding: '1.5rem', background: 'rgba(0, 255, 195, 0.05)', borderRadius: '15px', border: '1px solid rgba(0, 255, 195, 0.2)' }}>
              <h3 style={{ color: '#00ffc3', marginBottom: '1rem', fontSize: '1.3rem' }}>💰 Automatic Refunds</h3>
              <p style={{ color: '#b0b0b0', lineHeight: '1.6' }}>
                If a campaign fails to reach its target by the deadline, contributors automatically 
                receive refunds. This built-in protection ensures your funds are safe and returned 
                if campaign goals aren't met.
              </p>
            </div>

            <div style={{ padding: '1.5rem', background: 'rgba(0, 255, 195, 0.05)', borderRadius: '15px', border: '1px solid rgba(0, 255, 195, 0.2)' }}>
              <h3 style={{ color: '#00ffc3', marginBottom: '1rem', fontSize: '1.3rem' }}>⚡ Instant Transactions</h3>
              <p style={{ color: '#b0b0b0', lineHeight: '1.6' }}>
                Powered by Ethereum blockchain, all contributions and payments are processed 
                instantly and securely. No waiting periods or processing delays.
              </p>
            </div>

            <div style={{ padding: '1.5rem', background: 'rgba(0, 255, 195, 0.05)', borderRadius: '15px', border: '1px solid rgba(0, 255, 195, 0.2)' }}>
              <h3 style={{ color: '#00ffc3', marginBottom: '1rem', fontSize: '1.3rem' }}>🌐 Decentralized</h3>
              <p style={{ color: '#b0b0b0', lineHeight: '1.6' }}>
                No central authority controls your funds. The platform operates on a decentralized 
                network, ensuring that no single entity can manipulate or freeze your contributions.
              </p>
            </div>

            <div style={{ padding: '1.5rem', background: 'rgba(0, 255, 195, 0.05)', borderRadius: '15px', border: '1px solid rgba(0, 255, 195, 0.2)' }}>
              <h3 style={{ color: '#00ffc3', marginBottom: '1rem', fontSize: '1.3rem' }}>📊 Real-time Tracking</h3>
              <p style={{ color: '#b0b0b0', lineHeight: '1.6' }}>
                Monitor campaign progress in real-time with transparent statistics. Track 
                contributions, spending requests, and voting results all in one place.
              </p>
            </div>
          </div>
        </div>

        <div className="stats-panel">
          <h2>How It Works</h2>
          <div style={{ marginTop: '1.5rem' }}>
            <div style={{ marginBottom: '2rem', paddingLeft: '1rem', borderLeft: '3px solid #00ffc3' }}>
              <h3 style={{ color: '#ffffff', marginBottom: '0.5rem', fontSize: '1.2rem' }}>1. Connect Your Wallet</h3>
              <p style={{ color: '#b0b0b0', lineHeight: '1.6' }}>
                Start by connecting your MetaMask wallet to the platform. This allows you to 
                interact with the smart contract and make secure transactions.
              </p>
            </div>

            <div style={{ marginBottom: '2rem', paddingLeft: '1rem', borderLeft: '3px solid #00ffc3' }}>
              <h3 style={{ color: '#ffffff', marginBottom: '0.5rem', fontSize: '1.2rem' }}>2. Contribute to Campaigns</h3>
              <p style={{ color: '#b0b0b0', lineHeight: '1.6' }}>
                Browse active campaigns and contribute ETH to support projects you believe in. 
                Each contribution is recorded on the blockchain and gives you voting rights.
              </p>
            </div>

            <div style={{ marginBottom: '2rem', paddingLeft: '1rem', borderLeft: '3px solid #00ffc3' }}>
              <h3 style={{ color: '#ffffff', marginBottom: '0.5rem', fontSize: '1.2rem' }}>3. Vote on Spending Requests</h3>
              <p style={{ color: '#b0b0b0', lineHeight: '1.6' }}>
                Once a campaign reaches its funding target, campaign managers can create spending 
                requests. As a contributor, you can vote on these requests to approve or reject them.
              </p>
            </div>

            <div style={{ marginBottom: '2rem', paddingLeft: '1rem', borderLeft: '3px solid #00ffc3' }}>
              <h3 style={{ color: '#ffffff', marginBottom: '0.5rem', fontSize: '1.2rem' }}>4. Secure Fund Management</h3>
              <p style={{ color: '#b0b0b0', lineHeight: '1.6' }}>
                Approved spending requests are executed through smart contracts, ensuring funds 
                are transferred securely and transparently. All transactions are verifiable on the blockchain.
              </p>
            </div>
          </div>
        </div>

        <div className="stats-panel">
          <h2>Why Choose FundChain?</h2>
          <div style={{ marginTop: '1.5rem' }}>
            <p style={{ color: '#b0b0b0', lineHeight: '1.8', marginBottom: '1.5rem' }}>
              Traditional crowdfunding platforms often suffer from lack of transparency, high fees, 
              and the risk of fraud. FundChain addresses these issues by leveraging blockchain technology:
            </p>
            <ul style={{ color: '#b0b0b0', lineHeight: '2', paddingLeft: '1.5rem' }}>
              <li style={{ marginBottom: '0.8rem' }}>
                <strong style={{ color: '#00ffc3' }}>No Middlemen:</strong> Direct peer-to-peer transactions eliminate 
                intermediaries and reduce costs
              </li>
              <li style={{ marginBottom: '0.8rem' }}>
                <strong style={{ color: '#00ffc3' }}>Immutable Records:</strong> All transactions are permanently 
                recorded on the blockchain, preventing fraud and ensuring accountability
              </li>
              <li style={{ marginBottom: '0.8rem' }}>
                <strong style={{ color: '#00ffc3' }}>Community Governance:</strong> Contributors have a say in how 
                funds are used through the voting system
              </li>
              <li style={{ marginBottom: '0.8rem' }}>
                <strong style={{ color: '#00ffc3' }}>Global Access:</strong> Anyone with an internet connection and 
                a crypto wallet can participate, regardless of location
              </li>
              <li style={{ marginBottom: '0.8rem' }}>
                <strong style={{ color: '#00ffc3' }}>Lower Fees:</strong> Smart contracts reduce operational costs, 
                meaning more of your contribution goes to the cause
              </li>
            </ul>
          </div>
        </div>

        <div className="stats-panel">
          <h2>Tech Stack</h2>
          <div style={{ marginTop: '1.5rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            <div style={{ textAlign: 'center', padding: '1rem', background: 'rgba(0, 255, 195, 0.05)', borderRadius: '10px' }}>
              <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>⚛️</div>
              <div style={{ color: '#00ffc3', fontWeight: '600' }}>React.js</div>
            </div>
            <div style={{ textAlign: 'center', padding: '1rem', background: 'rgba(0, 255, 195, 0.05)', borderRadius: '10px' }}>
              <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🔷</div>
              <div style={{ color: '#00ffc3', fontWeight: '600' }}>Ethereum</div>
            </div>
            <div style={{ textAlign: 'center', padding: '1rem', background: 'rgba(0, 255, 195, 0.05)', borderRadius: '10px' }}>
              <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>📜</div>
              <div style={{ color: '#00ffc3', fontWeight: '600' }}>Solidity</div>
            </div>
            <div style={{ textAlign: 'center', padding: '1rem', background: 'rgba(0, 255, 195, 0.05)', borderRadius: '10px' }}>
              <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🦊</div>
              <div style={{ color: '#00ffc3', fontWeight: '600' }}>MetaMask</div>
            </div>
            <div style={{ textAlign: 'center', padding: '1rem', background: 'rgba(0, 255, 195, 0.05)', borderRadius: '10px' }}>
              <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🌐</div>
              <div style={{ color: '#00ffc3', fontWeight: '600' }}>Web3.js</div>
            </div>
          </div>
        </div>

        <div className="stats-panel" style={{ textAlign: 'center' }}>
          <h2>Get Started Today</h2>
          <p style={{ color: '#b0b0b0', lineHeight: '1.8', marginBottom: '2rem', fontSize: '1.1rem' }}>
            Join the future of crowdfunding. Connect your wallet and start contributing to campaigns 
            or create your own decentralized fundraising campaign.
          </p>
          {!account && (
            <button 
              className="hero-cta-btn" 
              onClick={initializeContract}
              disabled={loading}
              style={{ marginTop: '1rem' }}
            >
              {loading ? 'CONNECTING...' : 'CONNECT WALLET'}
            </button>
          )}
          {account && (
            <p style={{ color: '#00ffc3', fontSize: '1rem', marginTop: '1rem' }}>
              ✓ Wallet Connected: {account.slice(0, 10)}...
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default About;


