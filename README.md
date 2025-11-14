# CrowdFunding DApp Frontend

A decentralized crowdfunding application built with React and Solidity.

## Features

- **Campaign Management**: Create and manage crowdfunding campaigns
- **Contribution System**: Users can contribute ETH to campaigns
- **Spending Requests**: Campaign managers can create spending requests
- **Voting System**: Contributors can vote on spending requests
- **Refund System**: Automatic refunds if campaign fails
- **Modern UI**: Beautiful and responsive user interface

## Prerequisites

- Node.js (v14 or higher)
- MetaMask browser extension
- Deployed smart contract

## Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Update the contract configuration:
   - Replace `YOUR_CONTRACT_ADDRESS_HERE` in `src/App.js` with your deployed contract address
   - Update the `CONTRACT_ABI` array with your contract's ABI

3. Start the development server:
   ```bash
   npm start
   ```

## Usage

1. Connect your MetaMask wallet
2. View campaign information and progress
3. Contribute to the campaign
4. Vote on spending requests (if you're a contributor)
5. Create spending requests (if you're the campaign manager)
6. Request refunds if the campaign fails

## Smart Contract Functions

- `sendEth()`: Contribute to the campaign
- `createRequests()`: Create spending requests (manager only)
- `voteRequest()`: Vote on spending requests
- `makePayment()`: Execute approved payments (manager only)
- `refund()`: Request refund if campaign fails

## Technologies Used

- React.js
- Web3.js
- Solidity
- MetaMask
- CSS3 with modern styling

## License

This project is licensed under the MIT License.