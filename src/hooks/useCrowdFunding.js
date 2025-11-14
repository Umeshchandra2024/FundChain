import { useState, useCallback, useEffect } from 'react';
import { crowdFundingService, CrowdFundingService } from '../services/index.js';

export function useCrowdFunding() {
  const [account, setAccount] = useState(null);
  const [campaignData, setCampaignData] = useState({
    manager: '',
    target: 0,
    deadline: 0,
    raisedAmount: 0,
    noOfContributors: 0,
    minimumContribution: 0,
    numRequests: 0
  });
  const [isManager, setIsManager] = useState(false);
  const [loading, setLoading] = useState(false);
  const [requests, setRequests] = useState([]);
  const [userContribution, setUserContribution] = useState(0);
  const [transactionStatus, setTransactionStatus] = useState(null);
  const [contractBalance, setContractBalance] = useState('0');

  const initializeContract = useCallback(async () => {
    setLoading(true);
    try {
      await crowdFundingService.initialize();
      const connectedAccount = crowdFundingService.getAccount();
      setAccount(connectedAccount);
      await loadCampaignData();
    } catch (error) {
      let errorMessage = '';
      if (error && error.code === 4001) {
        errorMessage = 'Connection rejected. Please approve the connection in MetaMask.';
      } else if (error && typeof error.message === 'string' && error.message.includes('rejected')) {
        errorMessage = 'Connection was rejected. Please try again.';
      } else if (error && typeof error.message === 'string' && error.message.includes('install')) {
        errorMessage = 'MetaMask not detected. Please install MetaMask browser extension.';
      } else if (!CrowdFundingService.isMetaMaskAvailable()) {
        errorMessage = 'MetaMask not detected. Please install MetaMask extension.';
      } else if (error && typeof error.message === 'string' && error.message.includes('Unexpected error')) {
        errorMessage = 'Connection error. Please try again or disable other wallet extensions.';
      } else {
        errorMessage = 'Failed to connect wallet.';
      }
      alert(errorMessage);
      setAccount(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const loadCampaignData = useCallback(async () => {
    try {
      if (!crowdFundingService.isConnected()) return;
      const data = await crowdFundingService.loadCampaignData();
      setCampaignData(data);
      const managerStatus = await crowdFundingService.isManager();
      setIsManager(managerStatus);
      try {
        const contribution = await crowdFundingService.getUserContribution();
        setUserContribution(parseFloat(contribution));
      } catch (e) {
        setUserContribution(0);
      }
      const requestsData = await crowdFundingService.loadRequests(data.numRequests);
      setRequests(requestsData);
      try {
        const balance = await crowdFundingService.getContractBalance();
        setContractBalance(balance);
      } catch (_) {}
    } catch (error) {
      // no-op
    }
  }, []);

  const handleContribute = useCallback(async (amount) => {
    setLoading(true);
    setTransactionStatus(null);
    try {
      // Fetch freshest on-chain state before sending to avoid stale UI decisions
      const latest = await crowdFundingService.loadCampaignData();
      const now = new Date();
      const deadlineDate = latest && latest.deadline instanceof Date ? latest.deadline : new Date(latest.deadline * 1000);
      if (deadlineDate && now > deadlineDate) {
        const friendly = 'Deadline has passed';
        setTransactionStatus({ type: 'contribute', message: friendly, isError: true });
        return { ok: false, message: friendly };
      }
      const min = parseFloat(latest.minimumContribution || 0);
      const numericAmount = parseFloat(amount);
      if (!Number.isFinite(numericAmount) || numericAmount <= 0 || numericAmount < min) {
        const friendly = numericAmount <= 0 ? 'Amount must be greater than 0' : `Minimum contribution is ${latest.minimumContribution} ETH`;
        setTransactionStatus({ type: 'contribute', message: friendly, isError: true });
        return { ok: false, message: friendly };
      }

      const tx = await crowdFundingService.contribute(amount);
      await tx.wait();
      await loadCampaignData();
      setTransactionStatus({ type: 'contribute', message: `Successfully contributed ${amount} ETH`, txHash: tx.hash, isError: false });
      return { ok: true };
    } catch (error) {
      // Prefer ABI revert 'reason' if present (from staticCall / estimateGas)
      const friendly = (error && (error.reason || (error.error && error.error.message))) || (error && error.message) || 'Failed to contribute';
      setTransactionStatus({ type: 'contribute', message: friendly, isError: true });
      return { ok: false, message: friendly };
    } finally {
      setLoading(false);
    }
  }, [loadCampaignData]);

  const handleRefund = useCallback(async () => {
    setLoading(true);
    setTransactionStatus(null);
    try {
      const tx = await crowdFundingService.requestRefund();
      await tx.wait();
      await loadCampaignData();
      setTransactionStatus({ type: 'refund', message: 'Successfully requested refund', txHash: tx.hash, isError: false });
      return { ok: true };
    } catch (error) {
      const friendly = (error && (error.reason || (error.error && error.error.message))) || (error && error.message) || 'Failed to refund';
      setTransactionStatus({ type: 'refund', message: friendly, isError: true });
      return { ok: false, message: friendly };
    } finally {
      setLoading(false);
    }
  }, [loadCampaignData]);

  const handleCreateRequest = useCallback(async (description, recipient, value) => {
    setLoading(true);
    setTransactionStatus(null);
    try {
      const tx = await crowdFundingService.createRequest(description, recipient, value);
      await tx.wait();
      await loadCampaignData();
      setTransactionStatus({ type: 'createRequest', message: 'Spending request created successfully', txHash: tx.hash, isError: false });
      return { ok: true };
    } catch (error) {
      const friendly = (error && (error.reason || (error.error && error.error.message))) || (error && error.message) || 'Failed to create request';
      setTransactionStatus({ type: 'createRequest', message: friendly, isError: true });
      return { ok: false, message: friendly };
    } finally {
      setLoading(false);
    }
  }, [loadCampaignData]);

  const handleVoteRequest = useCallback(async (requestId) => {
    setLoading(true);
    setTransactionStatus(null);
    try {
      const tx = await crowdFundingService.voteRequest(requestId);
      await tx.wait();
      await loadCampaignData();
      setTransactionStatus({ type: 'vote', message: 'Vote submitted successfully', txHash: tx.hash, isError: false });
    } catch (error) {
      setTransactionStatus({ type: 'vote', message: (error && error.message) || 'Failed to vote', isError: true });
    }
    setLoading(false);
  }, [loadCampaignData]);

  const handleMakePayment = useCallback(async (requestId) => {
    setLoading(true);
    setTransactionStatus(null);
    try {
      const tx = await crowdFundingService.makePayment(requestId);
      await tx.wait();
      await loadCampaignData();
      setTransactionStatus({ type: 'payment', message: 'Payment released successfully', txHash: tx.hash, isError: false });
      return { ok: true };
    } catch (error) {
      const friendly = (error && (error.reason || (error.error && error.error.message))) || (error && error.message) || 'Failed to make payment';
      setTransactionStatus({ type: 'payment', message: friendly, isError: true });
      return { ok: false, message: friendly };
    } finally {
      setLoading(false);
    }
  }, [loadCampaignData]);

  // Sync account/data if already connected (e.g., navigated from another page)
  useEffect(() => {
    if (crowdFundingService.isConnected()) {
      const existing = crowdFundingService.getAccount();
      if (existing && account !== existing) {
        setAccount(existing);
        loadCampaignData();
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    account,
    campaignData,
    isManager,
    loading,
    requests,
    userContribution,
    transactionStatus,
    contractBalance,
    initializeContract,
    loadCampaignData,
    handleContribute,
    handleRefund,
    handleCreateRequest,
    handleVoteRequest,
    handleMakePayment
  };
}


