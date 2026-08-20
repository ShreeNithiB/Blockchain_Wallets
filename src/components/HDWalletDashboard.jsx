import React, { useState } from 'react';
import { generateHDMnemonic, deriveHDAccount } from '../services/walletService';
import { ArrowLeft, Plus, Copy, AlertTriangle } from 'lucide-react';

const HDWalletDashboard = ({ mnemonic, setMnemonic, accounts, setAccounts, onBack }) => {
  const [confirmedBackup, setConfirmedBackup] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = () => {
    const newMnemonic = generateHDMnemonic();
    setMnemonic(newMnemonic);
    setConfirmedBackup(false);
    setAccounts([]);
    setError('');
  };

  const handleDeriveAccount = () => {
    if (!mnemonic) return;
    const nextIndex = accounts.length;
    const res = deriveHDAccount(mnemonic, nextIndex);
    
    if (res.success) {
      setAccounts([...accounts, res]);
    } else {
      setError(res.error);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  // If no mnemonic, show creation screen
  if (!mnemonic) {
    return (
      <div className="max-w-2xl mx-auto mt-12 px-4 animate-slide-up">
        <button onClick={onBack} className="flex items-center text-gray-400 hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back
        </button>
        
        <div className="glass-card p-8 text-center border-purple-500/20 shadow-purple-500/5">
          <h2 className="text-3xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
            Generate HD Wallet
          </h2>
          <p className="text-gray-400 mb-8">
            Create a hierarchical deterministic wallet to securely manage multiple accounts from a single master seed.
          </p>
          <button 
            onClick={handleGenerate}
            className="px-8 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-medium transition-colors text-lg"
          >
            Generate HD Wallet
          </button>
        </div>
      </div>
    );
  }

  // If not confirmed backup, show mnemonic screen
  if (!confirmedBackup) {
    const words = mnemonic.split(' ');
    return (
      <div className="max-w-3xl mx-auto mt-12 px-4 animate-slide-up">
        <div className="glass-card p-8 border-red-500/30">
          <div className="flex items-center text-red-400 mb-6">
            <AlertTriangle className="w-6 h-6 mr-2" />
            <h2 className="text-xl font-bold">Secure Your Recovery Phrase</h2>
          </div>
          <p className="text-gray-300 mb-6">
            Write down these 12 words in order and store them in a secure, offline location. 
            Anyone with access to this phrase can control your assets.
          </p>
          
          <div className="grid grid-cols-3 md:grid-cols-4 gap-4 mb-8">
            {words.map((word, index) => (
              <div key={index} className="bg-gray-900 border border-gray-700 rounded-lg p-3 flex items-center">
                <span className="text-gray-500 w-6 text-sm">{index + 1}.</span>
                <span className="font-semibold text-white ml-2">{word}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={() => setConfirmedBackup(true)}
              className="flex-1 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-medium transition-colors"
            >
              I have securely stored my recovery phrase
            </button>
            <button 
              onClick={() => copyToClipboard(mnemonic)}
              className="py-3 px-6 bg-gray-800 hover:bg-gray-700 text-white rounded-xl font-medium transition-colors border border-gray-700 flex items-center justify-center"
            >
              <Copy className="w-4 h-4 mr-2" /> Copy
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Dashboard for derived accounts
  return (
    <div className="max-w-5xl mx-auto mt-8 px-4 animate-slide-up">
      <button onClick={onBack} className="flex items-center text-gray-400 hover:text-white mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-2" /> Switch Wallet Type
      </button>

      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold mb-2">HD Wallet Accounts</h2>
          <p className="text-gray-400">Master seed secured. Derive multiple addresses safely.</p>
        </div>
        <button 
          onClick={handleDeriveAccount}
          className="flex items-center px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors"
        >
          <Plus className="w-4 h-4 mr-2" /> Derive New Account
        </button>
      </div>

      {error && <p className="text-red-400 mb-4">{error}</p>}

      {accounts.length === 0 ? (
        <div className="glass-card p-12 text-center text-gray-400 border-dashed border-2 border-gray-700 bg-gray-900/30">
          No accounts derived yet. Click the button above to derive your first account.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {accounts.map((acc) => (
            <div key={acc.path} className="glass-card p-6 border-l-4 border-l-purple-500 hover:bg-gray-900/70 transition-colors">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-bold">Account {acc.index + 1}</h3>
                <span className="text-xs font-mono bg-purple-500/20 text-purple-300 px-2 py-1 rounded">
                  {acc.path}
                </span>
              </div>
              
              <div className="space-y-3">
                <div>
                  <p className="text-gray-500 text-xs mb-1">Address</p>
                  <div className="flex items-center justify-between bg-gray-950 p-2 rounded border border-gray-800">
                    <p className="font-mono text-sm text-gray-300 truncate pr-2">{acc.address}</p>
                    <button onClick={() => copyToClipboard(acc.address)} className="text-gray-400 hover:text-white transition-colors flex-shrink-0">
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default HDWalletDashboard;
