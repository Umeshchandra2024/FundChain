import { ethers } from 'ethers';

class WalletService {
  constructor() {
    this.provider = null;
    this.signer = null;
    this.account = null;
  }

  // Check if MetaMask exists (in multi-wallet environment too)
  static isMetaMaskAvailable() {
    if (typeof window === "undefined") return false;

    const eth = window.ethereum;
    if (!eth) return false;

    // Multi-provider environment: Phantom / Rabby / Coinbase also inject providers
    if (eth.providers) {
      return eth.providers.some(p => p.isMetaMask);
    }

    return eth.isMetaMask === true;
  }

  async initialize() {
    try {
      if (!WalletService.isMetaMaskAvailable()) {
        throw new Error('MetaMask not found. Please install MetaMask extension.');
      }

      let ethereum = window.ethereum;

      // ✅ Force-select MetaMask among injected providers
      if (ethereum.providers) {
        ethereum = ethereum.providers.find(p => p.isMetaMask);
      }

      if (!ethereum) throw new Error('MetaMask provider not detected');

      // Request wallet connection
      let accounts = await ethereum.request({ method: 'eth_requestAccounts' });

      if (!accounts.length) {
        throw new Error('No unlocked MetaMask accounts found.');
      }

      // ✅ ethers v6 provider setup
      this.provider = new ethers.BrowserProvider(ethereum);
      this.signer = await this.provider.getSigner();
      this.account = accounts[0];

      // Listen for account switching
      ethereum.on('accountsChanged', async (acc) => {
        if (acc.length > 0) {
          this.account = acc[0];
          this.signer = await this.provider.getSigner();
        } else {
          this.account = null;
        }
      });

      // Listen for network switching
      ethereum.on('chainChanged', () => window.location.reload());

      return true;
    } catch (error) {
      console.error('MetaMask Connection Error =>', error.message);
      throw error;
    }
  }

  getAccount() {
    return this.account;
  }

  isConnected() {
    return !!this.account;
  }

  getSigner() {
    return this.signer;
  }

  getProvider() {
    return this.provider;
  }
}

export default WalletService;
