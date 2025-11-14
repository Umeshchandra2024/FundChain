import React from 'react';
import { NavLink } from 'react-router-dom';

const Header = ({ account, onConnect, loading, showConnect = true }) => {
  const formatAddress = (address) => {
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo-section">
          <span className="hash-symbol">$</span>
          <span className="logo-text">FundChain</span>
        </div>
        <nav className="nav-menu">
          <NavLink to="/" className="nav-link">Home</NavLink>
          <NavLink to="/campaigns" className="nav-link">Campaigns</NavLink>
          <NavLink to="/requests" className="nav-link">Requests</NavLink>
          <NavLink to="/about" className="nav-link">About</NavLink>
          <NavLink to="/contribute" className="nav-link">Contribute</NavLink>
          <NavLink to="/fund" className="nav-link">Fund</NavLink>
        </nav>
        <div className="wallet-section">
          {account ? (
            <div className="account-info">
              <span className="account-address">{formatAddress(account)}</span>
              <span className="connected-indicator">●</span>
            </div>
          ) : (
            showConnect ? (
              <button 
                className="connect-wallet-btn" 
                onClick={onConnect}
                disabled={loading}
              >
                {loading ? 'CONNECTING...' : 'CONNECT WALLET'}
              </button>
            ) : null
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
