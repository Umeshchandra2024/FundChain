import WalletService from './walletService.js';
import ContractService from './contractService.js';

class CrowdFundingService {
  constructor() {
    this.walletService = new WalletService();
    this.contractService = new ContractService(this.walletService);
  }

  // Initialize everything
  async initialize() {
    await this.walletService.initialize();
    await this.contractService.initializeContract();
  }

  // Wallet methods
  getAccount() {
    return this.walletService.getAccount();
  }

  isConnected() {
    return this.walletService.isConnected();
  }

  static isMetaMaskAvailable() {
    return WalletService.isMetaMaskAvailable();
  }

  static getMetaMaskProvider() {
    return WalletService.getMetaMaskProvider();
  }

  // Contract methods
  async loadCampaignData() {
    return await this.contractService.loadCampaignData();
  }

  async loadRequests(numRequests) {
    return await this.contractService.loadRequests(numRequests);
  }

  async contribute(amount) {
    return await this.contractService.contribute(amount);
  }

  async createRequest(description, recipient, value) {
    return await this.contractService.createRequest(description, recipient, value);
  }

  async voteRequest(requestId) {
    return await this.contractService.voteRequest(requestId);
  }

  async makePayment(requestId) {
    return await this.contractService.makePayment(requestId);
  }

  async requestRefund() {
    return await this.contractService.requestRefund();
  }

  async getUserContribution() {
    return await this.contractService.getUserContribution();
  }

  async isManager() {
    return await this.contractService.isManager();
  }

  async getContractBalance() {
    return await this.contractService.getContractBalance();
  }
}

// Export singleton instance
export const crowdFundingService = new CrowdFundingService();

// Export class for static methods
export { CrowdFundingService };
