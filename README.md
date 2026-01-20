

# ♻️ KADHAM: Blockchain Waste-to-Reward System

**KADHAM** is a Decentralized Application (DApp) that leverages Blockchain technology to transform waste management into a rewarding economy. Users earn **GreenBonusCoin (GBC)** tokens for recycling, which in turn grants them discounts on eco-friendly products.

---

## 🚀 Key Features

* **Smart Waste Classification:** Automated rewards based on the type of waste (Plastic, Paper, Metal).
* **Tokenized Economy:** Uses a custom ERC-20 token (**GBC**) for rewards.
* **Dynamic Discounting:** Users holding a specific threshold of tokens (10 GBC) receive a **1% discount** on ETH purchases.
* **Transparent Ledger:** All transactions, rewards, and purchases are verifiable on the **Sepolia Testnet**.

---

## 🏗 Project Architecture

The project is divided into two main parts:

1. **Backend (Hardhat):** Solidity smart contracts deployed on Ethereum.
2. **Frontend (React):** A user-friendly interface that interacts with the blockchain via `ethers.js`.

---

## 🛠 Tech Stack

* **Blockchain:** Ethereum (Sepolia Testnet)
* **Smart Contracts:** Solidity ^0.8.20
* **Libraries:** OpenZeppelin (ERC-20 & Ownable)
* **Development Framework:** Hardhat
* **Frontend:** React.js
* **Provider:** Alchemy
* **Wallet:** MetaMask

---

## 📂 Folder Structure

```text
green-bonus-project/
├── contracts/             # Solidity Smart Contracts
│   ├── GreenBonusCoin.sol # ERC-20 Token Contract
│   └── WasteRewardSystem.sol # Logic & Store Contract
├── scripts/               # Deployment scripts
├── frontend/              # React Application
│   └── src/
│       └── App.js         # UI & Ethers.js integration
├── .env                   # Environment variables (Private)
└── hardhat.config.js      # Hardhat configuration

```

---

## How to Run the Project

### 1. Prerequisites

* Node.js installed.
* MetaMask extension in your browser.
* Alchemy/Infura account for Sepolia RPC URL.

### 2. Backend Setup

1. Open terminal in the root folder:
```bash
npm install

```


2. Create a `.env` file and add your credentials:
```text
SEPOLIA_RPC_URL=your_alchemy_url
PRIVATE_KEY=your_metamask_private_key

```


3. Compile and Deploy:
```bash
npx hardhat compile
npx hardhat run scripts/deploy.js --network sepolia

```


*Copy the **Token Address** and **System Address** printed in the terminal.*

### 3. Frontend Setup

1. Navigate to the frontend folder:
```bash
cd frontend
npm install

```


2. Open `src/App.js` and paste your contract addresses:
```javascript
const TOKEN_ADDRESS = "YOUR_DEPLOYED_TOKEN_ADDRESS";
const SYSTEM_ADDRESS = "YOUR_DEPLOYED_SYSTEM_ADDRESS";

```


3. Start the application:
```bash
npm start

```


*The app will open at `http://localhost:3000`.*

---

## ⚖️ Reward & Pricing Logic

| Waste Type | Reward Amount |
| --- | --- |
| 🧴 Plastic | 5 GBC |
| 📄 Paper | 2 GBC |
| 🛠 Metal | 10 GBC |

* **Product Base Price:** 0.05 ETH
* **VIP Perk:** If GBC Balance , Price = 0.0495 ETH (1% Discount).

---

## 🛠 Common Fixes

* **Authentication Error:** Ensure your Alchemy URL in `.env` includes the full key.
* **Gas Error:** Ensure your wallet has Sepolia ETH from a faucet.
* **Unused Var Warnings:** These do not affect functionality; the app will still compile and run.



### Final Next Step

Would you like me to help you create a **slide deck content** for your presentation tomorrow based on this README?
