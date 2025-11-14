import { ethers } from 'ethers';
import { CONTRACT_ADDRESS, CONTRACT_ABI } from '../contracts/config.js';

class ContractService {
  constructor(walletService) {
    this.walletService = walletService;
    this.contract = null;
  }

  // Initialize contract instance
  async initializeContract() {
    if (!this.walletService.isConnected()) {
      throw new Error('Wallet not connected');
    }

    const signer = this.walletService.getSigner();
    this.contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
    
    // Setup listener for account changes on the underlying ethereum provider
    if (typeof window !== 'undefined' && window.ethereum) {
      window.ethereum.on('accountsChanged', () => {
        // Reload the contract with new signer when account changes
        if (this.walletService.isConnected()) {
          const newSigner = this.walletService.getSigner();
          this.contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, newSigner);
        } else {
          this.contract = null;
        }
      });
    }
  }

  // Load campaign data
  async loadCampaignData() {
    try {
      if (!this.contract) {
        await this.initializeContract();
      }

      const manager = await this.contract.manager();
      // Use getFunction to disambiguate from ethers v6 Contract.target property (address)
      const target = await this.contract.getFunction('target')();
      const deadline = await this.contract.deadline();
      const raisedAmount = await this.contract.raisedAmount();
      const noOfContributors = await this.contract.noOfContributors();
      const minimumContribution = await this.contract.minimumContribution();
      const numRequests = await this.contract.numRequests();

      return {
        manager,
        target: ethers.formatEther(target),
        deadline: new Date(Number(deadline) * 1000),
        raisedAmount: ethers.formatEther(raisedAmount),
        noOfContributors: Number(noOfContributors),
        minimumContribution: ethers.formatEther(minimumContribution),
        numRequests: Number(numRequests)
      };
    } catch (error) {
      console.error('Error loading campaign data:', error);
      throw error;
    }
  }

  // Load spending requests
  async loadRequests(numRequests) {
    try {
      if (!this.contract) {
        await this.initializeContract();
      }

      const requests = [];
      for (let i = 0; i < numRequests; i++) {
        const request = await this.contract.requests(i);
        requests.push({
          id: i,
          description: request.description,
          recipient: request.recipient,
          value: ethers.formatEther(request.value),
          completed: request.completed,
          noOfVoters: Number(request.noOfVoters)
        });
      }
      return requests;
    } catch (error) {
      console.error('Error loading requests:', error);
      throw error;
    }
  }

  // Contribute to campaign
  async contribute(amount) {
    try {
      if (!this.contract) {
        await this.initializeContract();
      }

      const amountInWei = ethers.parseEther(amount.toString());
      // First, simulate the call using provider.call to capture revert data and parse ABI error
      const txData = await this.contract.sendEth.populateTransaction({ value: amountInWei });
      const provider = this.walletService.getProvider();
      const to = await this.contract.getAddress();
      const from = this.walletService.getAccount();
      try {
        await provider.call({ ...txData, to, from });
      } catch (simErr) {
        const data = simErr && (simErr.data || (simErr.info && simErr.info.error && simErr.info.error.data));
        if (data) {
          try {
            const parsed = this.contract.interface.parseError(data);
            const reason = (parsed && parsed.args && parsed.args[0]) || parsed?.name || 'Transaction reverted';
            const err = new Error(reason);
            err.reason = reason;
            throw err;
          } catch (_) {
            // Fall through to generic error
          }
        }
        throw simErr;
      }

      const tx = await this.contract.sendEth({ value: amountInWei });
      await tx.wait();
      return tx;
    } catch (error) {
      console.error('Error contributing:', error);
      throw error;
    }
  }

  // Create spending request (manager only)
  async createRequest(description, recipient, value) {
    try {
      if (!this.contract) {
        await this.initializeContract();
      }

      const valueInWei = ethers.parseEther(value.toString());
      const tx = await this.contract.createRequests(description, recipient, valueInWei);
      await tx.wait();
      return tx;
    } catch (error) {
      console.error('Error creating request:', error);
      throw error;
    }
  }

  // Vote on spending request
  async voteRequest(requestId) {
    try {
      if (!this.contract) {
        await this.initializeContract();
      }

      const tx = await this.contract.voteRequest(requestId);
      await tx.wait();
      return tx;
    } catch (error) {
      console.error('Error voting:', error);
      throw error;
    }
  }

  // Make payment (manager only)
  async makePayment(requestId) {
    try {
      if (!this.contract) {
        await this.initializeContract();
      }

      // Simulate first to extract revert reason from ABI
      const populated = await this.contract.makePayment.populateTransaction(requestId);
      const provider = this.walletService.getProvider();
      const to = await this.contract.getAddress();
      const from = this.walletService.getAccount();
      try {
        await provider.call({ ...populated, to, from });
      } catch (simErr) {
        const data = simErr && (simErr.data || (simErr.info && simErr.info.error && simErr.info.error.data));
        if (data) {
          try {
            const parsed = this.contract.interface.parseError(data);
            const reason = (parsed && parsed.args && parsed.args[0]) || parsed?.name || 'Transaction reverted';
            const err = new Error(reason);
            err.reason = reason;
            throw err;
          } catch (_) {
            // fallthrough
          }
        }
        throw simErr;
      }

      const tx = await this.contract.makePayment(requestId);
      await tx.wait();
      return tx;
    } catch (error) {
      console.error('Error making payment:', error);
      throw error;
    }
  }

  // Request refund
  async requestRefund() {
    try {
      if (!this.contract) {
        await this.initializeContract();
      }

      // Simulate first to extract ABI revert reason
      const populated = await this.contract.refund.populateTransaction();
      const provider = this.walletService.getProvider();
      const to = await this.contract.getAddress();
      const from = this.walletService.getAccount();
      try {
        await provider.call({ ...populated, to, from });
      } catch (simErr) {
        const data = simErr && (simErr.data || (simErr.info && simErr.info.error && simErr.info.error.data));
        if (data) {
          try {
            const parsed = this.contract.interface.parseError(data);
            const reason = (parsed && parsed.args && parsed.args[0]) || parsed?.name || 'Transaction reverted';
            const err = new Error(reason);
            err.reason = reason;
            throw err;
          } catch (_) {
            // fallthrough
          }
        }
        throw simErr;
      }

      const tx = await this.contract.refund();
      await tx.wait();
      return tx;
    } catch (error) {
      console.error('Error requesting refund:', error);
      throw error;
    }
  }

  // Get user contribution amount
  async getUserContribution() {
    try {
      if (!this.contract) {
        await this.initializeContract();
      }

      const account = this.walletService.getAccount();
      const contribution = await this.contract.contributors(account);
      return ethers.formatEther(contribution);
    } catch (error) {
      console.error('Error getting user contribution:', error);
      throw error;
    }
  }

  // Check if user is manager
  async isManager() {
    try {
      if (!this.contract) {
        await this.initializeContract();
      }

      const manager = await this.contract.manager();
      const account = this.walletService.getAccount();
      return account.toLowerCase() === manager.toLowerCase();
    } catch (error) {
      console.error('Error checking manager status:', error);
      throw error;
    }
  }

  // Get contract balance
  async getContractBalance() {
    try {
      if (!this.contract) {
        await this.initializeContract();
      }

      const balance = await this.contract.getContractBalance();
      return ethers.formatEther(balance);
    } catch (error) {
      console.error('Error getting contract balance:', error);
      throw error;
    }
  }
}

export default ContractService;
