# MemeUSDT (musdt) - BEP20 Token Smart Contract

A Binance Smart Chain (BSC) compatible ERC20/BEP20 token built with Solidity, Truffle Framework, and OpenZeppelin libraries.

---

## Table of Contents

- [Overview](#overview)
- [Token Details](#token-details)
- [Project Structure](#project-structure)
- [Tech Stack](#tech-stack)
- [Smart Contract Features](#smart-contract-features)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Environment Setup](#environment-setup)
- [Compilation](#compilation)
- [Deployment](#deployment)
- [Contract Verification](#contract-verification)
- [Network Configurations](#network-configurations)
- [Security](#security)
- [License](#license)

---

## Overview

MemeUSDT is a mintable and burnable BEP20 token deployed on the Binance Smart Chain. The contract is built using OpenZeppelin's audited and battle-tested smart contract libraries, ensuring security and reliability.

---

## Token Details

| Property        | Value                        |
|-----------------|------------------------------|
| **Name**        | Memeusdt                     |
| **Symbol**      | musdt                        |
| **Decimals**    | 18                           |
| **Initial Supply** | 21,000,000,000 (21 Billion) |
| **Standard**    | BEP20 / ERC20                |
| **Solidity**    | 0.8.27                       |
| **Mintable**    | Yes (Owner only)             |
| **Burnable**    | Yes (Any holder)             |

---

## Project Structure

```
token/
├── contracts/                     # Solidity smart contracts
│   └── MemeUSDT.sol              # Main token contract
├── migrations/                    # Truffle deployment scripts
│   └── 2_deploy_artie.js         # MemeUSDT deployment migration
├── build/                         # Compiled contract artifacts (auto-generated)
│   └── contracts/
│       ├── MemeUSDT.json         # Main contract ABI & bytecode
│       ├── ERC20.json            # OpenZeppelin ERC20 artifact
│       ├── ERC20Burnable.json    # Burnable extension artifact
│       ├── IERC20.json           # ERC20 interface artifact
│       ├── IERC20Metadata.json   # Metadata interface artifact
│       ├── Ownable.json          # Ownership artifact
│       └── Context.json          # Context artifact
├── node_modules/                  # NPM dependencies
├── MemeUSDT_flat.sol             # Flattened contract (for verification)
├── .env                           # Environment variables (DO NOT COMMIT)
├── .gitignore                     # Git ignore rules
├── package.json                   # NPM dependencies & scripts
├── package-lock.json              # Locked dependency versions
├── truffle-config.js              # Truffle configuration
└── README.md                      # This file
```

---

## Tech Stack

| Technology                  | Version   | Purpose                                  |
|-----------------------------|-----------|------------------------------------------|
| **Solidity**                | 0.8.27    | Smart contract programming language      |
| **Truffle Framework**       | -         | Development, testing & deployment framework |
| **OpenZeppelin Contracts**  | 4.9.6     | Secure, audited smart contract libraries |
| **HDWallet Provider**       | 2.1.15    | Wallet integration for deployments       |
| **dotenv**                  | 16.5.0    | Environment variable management          |
| **truffle-plugin-verify**   | 0.6.7     | Contract verification on BSCScan         |
| **Node.js**                 | -         | Runtime environment                      |
| **npm**                     | -         | Package manager                          |

---

## Smart Contract Features

### Contract Inheritance

```
MemeUSDT
├── ERC20 (OpenZeppelin)
│   ├── Context
│   ├── IERC20
│   └── IERC20Metadata
├── Ownable (OpenZeppelin)
│   └── Context
└── ERC20Burnable (OpenZeppelin)
    └── ERC20
```

### Functions

| Function | Access | Description |
|----------|--------|-------------|
| `constructor()` | Deploy time | Mints 21 billion tokens to deployer |
| `mint(address to, uint256 amount)` | Owner only | Mint new tokens to any address |
| `burn(uint256 amount)` | Any holder | Burn own tokens (reduces supply) |
| `transfer(address to, uint256 amount)` | Any holder | Standard ERC20 transfer |
| `approve(address spender, uint256 amount)` | Any holder | Approve spender allowance |
| `transferFrom(address from, address to, uint256 amount)` | Approved spender | Transfer on behalf of another |
| `balanceOf(address account)` | Public (view) | Check token balance |
| `totalSupply()` | Public (view) | Get total token supply |
| `allowance(address owner, address spender)` | Public (view) | Check spending allowance |

---

## Prerequisites

Make sure you have the following installed:

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Truffle** (global install recommended)
  ```bash
  npm install -g truffle
  ```
- **A BSC wallet** with BNB for gas fees (testnet BNB for testing)

---

## Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd token
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

---

## Environment Setup

Create a `.env` file in the project root with the following variables:

```env
PRIVATE_KEY=your_wallet_private_key_here
BSCSCAN_API_KEY=your_bscscan_api_key_here
BSC_TESTNET_RPC=https://data-seed-prebsc-1-s1.binance.org:8545/
BSC_MAINNET_RPC=https://bsc-dataseed.binance.org/
```

> **WARNING:** Never commit your `.env` file or share your private key. Always keep it in `.gitignore`.

### Getting the required keys:

- **PRIVATE_KEY:** Export from your wallet (MetaMask > Account Details > Export Private Key)
- **BSCSCAN_API_KEY:** Register at [BSCScan](https://bscscan.com/myapikey) and create an API key
- **BSC_TESTNET_RPC:** Public BSC testnet RPC endpoint
- **BSC_MAINNET_RPC:** Public BSC mainnet RPC endpoint

### Getting Testnet BNB:

- Visit the [BSC Testnet Faucet](https://testnet.binance.org/faucet-smart) to get free testnet BNB for gas fees

---

## Compilation

Compile the smart contracts:

```bash
truffle compile
```

This generates ABI and bytecode files in the `build/contracts/` directory.

---

## Deployment

### Deploy to BSC Testnet (default):

```bash
truffle migrate --network bsctestnet
```

### Deploy to BSC Mainnet:

> Uncomment the `bscmainnet` network config in `truffle-config.js` first, and comment out the testnet config.

```bash
truffle migrate --network bscmainnet
```

### Deployment Output:

After successful deployment, you will receive:
- Contract address
- Transaction hash
- Gas used
- Block number

Save the contract address for verification and interaction.

---

## Contract Verification

Verify the contract on BSCScan after deployment:

```bash
truffle run verify MemeUSDT --network bsctestnet
```

For mainnet:
```bash
truffle run verify MemeUSDT --network bscmainnet
```

Alternatively, you can use the flattened contract file (`MemeUSDT_flat.sol`) for manual verification on BSCScan.

---

## Network Configurations

The `truffle-config.js` includes configurations for multiple networks:

| Network | Chain ID | Status | RPC Endpoint |
|---------|----------|--------|--------------|
| **BSC Testnet** | 97 | Active | `data-seed-prebsc-1-s1.binance.org:8545` |
| **BSC Mainnet** | 56 | Commented | `bsc-dataseed.binance.org` |
| **Ethereum Mainnet** | 1 | Commented | Via Alchemy |
| **Ethereum Sepolia** | 11155111 | Commented | Via Alchemy |
| **Ethereum Holesky** | 17000 | Commented | Via Alchemy |

To switch networks, uncomment the desired configuration in `truffle-config.js` and comment out the current active one.

---

## Security

- Built on **OpenZeppelin v4.9.6** audited contracts
- **Ownable** pattern ensures only the contract owner can mint new tokens
- **ERC20Burnable** allows token holders to burn their own tokens
- Solidity compiler **v0.8.27** with built-in overflow/underflow protection
- Optimizer enabled with **200 runs** for gas efficiency

### Important Security Notes:

- Never commit `.env` or any file containing private keys
- Always test on BSC Testnet before deploying to Mainnet
- Verify the contract on BSCScan after deployment
- Keep your private key secure and never share it

---

## Useful Commands

```bash
# Install dependencies
npm install

# Compile contracts
truffle compile

# Deploy to BSC testnet
truffle migrate --network bsctestnet

# Verify contract on BSCScan
truffle run verify MemeUSDT --network bsctestnet

# Open Truffle console
truffle console --network bsctestnet

# Run tests (if available)
truffle test
```

---

## Useful Links

- [BSCScan Testnet Explorer](https://testnet.bscscan.com/)
- [BSCScan Mainnet Explorer](https://bscscan.com/)
- [OpenZeppelin Contracts Docs](https://docs.openzeppelin.com/contracts/4.x/)
- [Truffle Documentation](https://trufflesuite.com/docs/)
- [BSC Documentation](https://docs.bnbchain.org/)

---

## License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.
