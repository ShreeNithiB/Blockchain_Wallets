import React, { useState, useEffect } from 'react';
import { createStandardWallet, importStandardWallet } from '../services/walletService';
import { getBalance, sendTransaction } from '../services/transactionService';
import { ArrowLeft, Copy, Send, RefreshCw, AlertTriangle, Eye, EyeOff } from 'lucide-react';

const StandardWalletDashboard = ({ wallet, setWallet, onBack }) => {
  const [importKey, setImportKey] = useState('');
  const [balance, setBalance] = useState('0.0');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPrivateKey, setShowPrivateKey] = useState(false);

  // Send states
  const [sendTo, setSendTo] = useState('');
  const [sendAmount, setSendAmount] = useState('');
  const [sendLoading, setSendLoading] = useState(false);
  const [txHash, setTxHash] = useState('');

  const fetchBalance = async (address) => {
    const res = await getBalance(address);
    if (res.success) {
      setBalance(res.balance);
    }
  };

  useEffect(() => {
    if (wallet?.address) {
      fetchBalance(wallet.address);
    }
  }, [wallet]);

  const handleCreate = () => {
    const newWallet = createStandardWallet();
    setWallet(newWallet);
    setError('');
  };

  const handleImport = () => {
    setError('');
    if (!importKey) return setError('Please enter a private key');
    const res = importStandardWallet(importKey);
    if (res.success) {
      setWallet(res);
      setImportKey('');
    } else {
      setError(res.error);
    }
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!sendTo || !sendAmount) return;
    setError('');
    setSendLoading(true);
    setTxHash('');
    
    const res = await sendTransaction(wallet.privateKey, sendTo, sendAmount);
    if (res.success) {
      setTxHash(res.hash);
      // Optional: Wait for tx to confirm then refresh balance
      res.wait().then(() => fetchBalance(wallet.address)).catch(console.error);
    } else {
      setError(res.error);
    }
    setSendLoading(false);
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  if (!wallet) {
    return (
      <div className="max-w-2xl mx-auto mt-12 px-4 animate-slide-up">
        <button onClick={onBack} className="flex items-center text-gray-400 hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back
        </button>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div className="glass-card p-6">
            <h3 className="text-xl font-bold mb-4">Create New Wallet</h3>
            <p className="text-gray-400 text-sm mb-6">Generate a new blockchain wallet securely.</p>
            <button 
              onClick={handleCreate}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition-colors"
            >
              Create Wallet
            </button>
          </div>

          <div className="glass-card p-6">
            <h3 className="text-xl font-bold mb-4">Import Wallet</h3>
            <p className="text-gray-400 text-sm mb-4">Import using an existing private key.</p>
            <input 
              type="password"
              placeholder="Private Key (0x...)"
              value={importKey}
              onChange={(e) => setImportKey(e.target.value)}
              className="w-full bg-gray-950 border border-gray-700 rounded-lg px-4 py-2 mb-4 text-white focus:outline-none focus:border-blue-500"
            />
            <button 
              onClick={handleImport}
              className="w-full py-3 bg-gray-800 hover:bg-gray-700 text-white rounded-xl font-medium transition-colors border border-gray-700"
            >
              Import Wallet
            </button>
            {error && <p className="text-red-400 text-sm mt-3">{error}</p>}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto mt-8 px-4 animate-slide-up">
      <button onClick={onBack} className="flex items-center text-gray-400 hover:text-white mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-2" /> Switch Wallet Type
      </button>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Wallet Details Card */}
        <div className="md:col-span-2 space-y-6">
          <div className="glass-card p-8 bg-gradient-to-br from-gray-900 to-blue-900/20">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-gray-400 text-sm font-medium mb-1">Total Balance</h2>
                <div className="text-4xl font-bold text-white flex items-center">
                  {balance} <span className="text-xl text-blue-400 ml-2">SEP ETH</span>
                </div>
              </div>
              <button 
                onClick={() => fetchBalance(wallet.address)}
                className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700 transition-colors"
                title="Refresh Balance"
              >
                <RefreshCw className="w-5 h-5 text-gray-300" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="bg-gray-950/50 p-4 rounded-xl border border-gray-800">
                <p className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-1">Wallet Address</p>
                <div className="flex items-center justify-between">
                  <p className="font-mono text-sm text-gray-200 truncate pr-4">{wallet.address}</p>
                  <button onClick={() => copyToClipboard(wallet.address)} className="text-gray-400 hover:text-white transition-colors">
                    <Copy className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="bg-gray-950/50 p-4 rounded-xl border border-gray-800">
                <p className="text-red-400/80 text-xs font-medium uppercase tracking-wider mb-1 flex items-center">
                  <AlertTriangle className="w-3 h-3 mr-1" /> Private Key (Keep Secret)
                </p>
                <div className="flex items-center justify-between">
                  <p className="font-mono text-sm text-gray-400 truncate pr-4">
                    {showPrivateKey ? wallet.privateKey : '••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••••'}
                  </p>
                  <div className="flex space-x-2">
                    <button onClick={() => setShowPrivateKey(!showPrivateKey)} className="text-gray-400 hover:text-white transition-colors">
                      {showPrivateKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                    <button onClick={() => copyToClipboard(wallet.privateKey)} className="text-gray-400 hover:text-white transition-colors">
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Form */}
        <div className="md:col-span-1">
          <div className="glass-card p-6 h-full flex flex-col">
            <h3 className="text-lg font-bold mb-4 flex items-center">
              <Send className="w-5 h-5 mr-2 text-blue-400" /> Send Assets
            </h3>
            
            <form onSubmit={handleSend} className="flex-1 flex flex-col space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">Recipient Address</label>
                <input 
                  type="text"
                  placeholder="0x..."
                  value={sendTo}
                  onChange={(e) => setSendTo(e.target.value)}
                  className="w-full bg-gray-950 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 font-mono text-sm"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm text-gray-400 mb-1">Amount (ETH)</label>
                <input 
                  type="number"
                  step="0.000000000000000001"
                  placeholder="0.0"
                  value={sendAmount}
                  onChange={(e) => setSendAmount(e.target.value)}
                  className="w-full bg-gray-950 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 font-mono text-sm"
                  required
                />
              </div>

              {error && <p className="text-red-400 text-xs">{error}</p>}
              {txHash && (
                <div className="text-green-400 text-xs bg-green-400/10 p-2 rounded border border-green-400/20 break-all">
                  Tx Sent! Hash: <br/> {txHash}
                </div>
              )}

              <div className="mt-auto pt-4">
                <button 
                  type="submit"
                  disabled={sendLoading}
                  className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-xl font-medium transition-colors"
                >
                  {sendLoading ? 'Sending...' : 'Confirm & Send'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StandardWalletDashboard;
