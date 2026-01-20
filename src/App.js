import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import './App.css';

// Import ABIs (you'll need to copy these from artifacts after compiling)
import GreenBonusCoinABI from './contracts/GreenBonusCoin.json';
import RewardsShopABI from './contracts/RewardsShop.json';

// Contract addresses (UPDATE THESE AFTER DEPLOYMENT)
const GBC_TOKEN_ADDRESS = "0x2a517441aaEB67E309b3c170000390EbE9b4b761";
const REWARDS_SHOP_ADDRESS = "0xf183bb0f09dCE5F979136A2E31b8110B375827C8";

// Fixed test user address (UPDATE THIS)
const TEST_USER_ADDRESS = "0x8626f6940E2eb28930eFb4CeF49B2d1F2C9C1199";

function App() {
  const [account, setAccount] = useState('');
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [gbcContract, setGbcContract] = useState(null);
  const [shopContract, setShopContract] = useState(null);
  
  const [gbcBalance, setGbcBalance] = useState('0');
  const [basePrice, setBasePrice] = useState('0');
  const [discountedPrice, setDiscountedPrice] = useState('0');
  const [hasDiscount, setHasDiscount] = useState(false);
  const [selectedWaste, setSelectedWaste] = useState('0');
  
  const [message, setMessage] = useState('');
  const [txHash, setTxHash] = useState('');
  const [loading, setLoading] = useState(false);

  // Connect to MetaMask
  const connectWallet = async () => {
    try {
      if (!window.ethereum) {
        alert('Please install MetaMask!');
        return;
      }

      const provider = new ethers.providers.Web3Provider(window.ethereum);
      await provider.send("eth_requestAccounts", []);
      const signer = provider.getSigner();
      const address = await signer.getAddress();

      setProvider(provider);
      setSigner(signer);
      setAccount(address);

      // Initialize contracts
      const gbcToken = new ethers.Contract(
        GBC_TOKEN_ADDRESS,
        GreenBonusCoinABI.abi,
        signer
      );
      const shop = new ethers.Contract(
        REWARDS_SHOP_ADDRESS,
        RewardsShopABI.abi,
        signer
      );

      setGbcContract(gbcToken);
      setShopContract(shop);

      setMessage('Wallet connected successfully!');
    } catch (error) {
      console.error('Error connecting wallet:', error);
      setMessage('Error connecting wallet: ' + error.message);
    }
  };

  // Load data
  const loadData = async () => {
    if (!gbcContract || !shopContract) return;

    try {
      // Get GBC balance for test user
      const balance = await gbcContract.balanceOf(TEST_USER_ADDRESS);
      setGbcBalance(ethers.utils.formatUnits(balance, 18));

      // Get base price
      const price = await shopContract.productBasePrice();
      setBasePrice(ethers.utils.formatEther(price));

      // Check if user qualifies for discount
      const qualifies = await shopContract.qualifiesForDiscount(TEST_USER_ADDRESS);
      setHasDiscount(qualifies);

      // Get discounted price
      const finalPrice = await shopContract.getPrice(TEST_USER_ADDRESS);
      setDiscountedPrice(ethers.utils.formatEther(finalPrice));
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  // Claim reward
  const claimReward = async () => {
    if (!shopContract) return;

    setLoading(true);
    setMessage('');
    setTxHash('');

    try {
      const tx = await shopContract.distributeReward(TEST_USER_ADDRESS, selectedWaste);
      setMessage('Transaction submitted! Waiting for confirmation...');
      
      const receipt = await tx.wait();
      setTxHash(receipt.transactionHash);
      
      const wasteTypes = ['Plastic', 'Paper', 'Metal'];
      const rewards = ['5', '2', '10'];
      
      setMessage(`✅ Reward distributed! ${rewards[selectedWaste]} GBC for ${wasteTypes[selectedWaste]}`);
      
      // Reload data
      await loadData();
    } catch (error) {
      console.error('Error claiming reward:', error);
      setMessage('❌ Error: ' + error.message);
    }

    setLoading(false);
  };

  // Buy product
  const buyProduct = async () => {
    if (!shopContract) return;

    setLoading(true);
    setMessage('');
    setTxHash('');

    try {
      const price = await shopContract.getPrice(account);
      
      const tx = await shopContract.purchaseProduct({
        value: price
      });
      
      setMessage('Transaction submitted! Waiting for confirmation...');
      
      const receipt = await tx.wait();
      setTxHash(receipt.transactionHash);
      
      if (hasDiscount) {
        setMessage('✅ Product purchased with 1% discount!');
      } else {
        setMessage('✅ Product purchased successfully!');
      }
      
      // Reload data
      await loadData();
    } catch (error) {
      console.error('Error buying product:', error);
      setMessage('❌ Error: ' + error.message);
    }

    setLoading(false);
  };

  // Auto-connect on load
  useEffect(() => {
    connectWallet();
  }, []);

  // Load data when contracts are ready
  useEffect(() => {
    if (gbcContract && shopContract) {
      loadData();
    }
  }, [gbcContract, shopContract]);

  return (
    <div className="App">
      <header className="App-header">
        <h1>🌱 GreenBonus Rewards System</h1>
        <p className="subtitle">Earn GBC tokens for recycling waste!</p>
      </header>

      <div className="container">
        {/* Wallet Connection */}
        <div className="card">
          <h2>💳 Wallet</h2>
          {account ? (
            <div>
              <p className="address">Connected: {account.slice(0, 6)}...{account.slice(-4)}</p>
              <p className="test-user">Test User: {TEST_USER_ADDRESS.slice(0, 6)}...{TEST_USER_ADDRESS.slice(-4)}</p>
            </div>
          ) : (
            <button onClick={connectWallet} className="btn btn-primary">
              Connect MetaMask
            </button>
          )}
        </div>

        {/* GBC Balance */}
        <div className="card">
          <h2>💰 Your GBC Balance</h2>
          <p className="balance">{parseFloat(gbcBalance).toFixed(2)} GBC</p>
          {hasDiscount && <p className="discount-badge">🎉 Discount Eligible!</p>}
        </div>

        {/* Claim Rewards */}
        <div className="card">
          <h2>♻️ Claim Rewards</h2>
          <div className="form-group">
            <label>Select Waste Type:</label>
            <select 
              value={selectedWaste} 
              onChange={(e) => setSelectedWaste(e.target.value)}
              className="select"
            >
              <option value="0">Plastic (5 GBC)</option>
              <option value="1">Paper (2 GBC)</option>
              <option value="2">Metal (10 GBC)</option>
            </select>
          </div>
          <button 
            onClick={claimReward} 
            disabled={loading || !account}
            className="btn btn-success"
          >
            {loading ? 'Processing...' : 'Claim Reward'}
          </button>
        </div>

        {/* Buy Product */}
        <div className="card">
          <h2>🛒 Buy Product</h2>
          <div className="price-info">
            <p>Base Price: <strong>{basePrice} ETH</strong></p>
            {hasDiscount ? (
              <p className="discount-price">
                Your Price: <strong>{discountedPrice} ETH</strong> 
                <span className="discount-text"> (1% discount applied!)</span>
              </p>
            ) : (
              <p>Your Price: <strong>{discountedPrice} ETH</strong></p>
            )}
            {!hasDiscount && parseFloat(gbcBalance) < 10 && (
              <p className="hint">💡 Get 10+ GBC for 1% discount!</p>
            )}
          </div>
          <button 
            onClick={buyProduct} 
            disabled={loading || !account}
            className="btn btn-primary"
          >
            {loading ? 'Processing...' : 'Buy Product'}
          </button>
        </div>

        {/* Messages */}
        {message && (
          <div className={`message ${message.includes('❌') ? 'error' : 'success'}`}>
            {message}
          </div>
        )}

        {/* Transaction Link */}
        {txHash && (
          <div className="tx-link">
            <a 
              href={`https://sepolia.etherscan.io/tx/${txHash}`} 
              target="_blank" 
              rel="noopener noreferrer"
            >
              View on Etherscan: {txHash.slice(0, 10)}...{txHash.slice(-8)}
            </a>
          </div>
        )}
      </div>

      <footer>
        <p>Network: Sepolia Testnet</p>
        <p>Make sure you're connected to Sepolia in MetaMask</p>
      </footer>
    </div>
  );
}

export default App;