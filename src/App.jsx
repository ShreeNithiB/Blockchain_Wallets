import React, { useState } from 'react';
import { Wallet, Globe, Shield, CreditCard, ChevronRight } from 'lucide-react';
import StandardWalletDashboard from './components/StandardWalletDashboard';
import HDWalletDashboard from './components/HDWalletDashboard';
import Header from './components/Header';

function App() {
  const [walletType, setWalletType] = useState(null); // 'standard' | 'hd' | null
  
  // Standard wallet state
  const [standardWallet, setStandardWallet] = useState(null);
  
  // HD wallet state
  const [hdMnemonic, setHdMnemonic] = useState(null);
  const [hdAccounts, setHdAccounts] = useState([]);

  const handleWalletSelect = (type) => {
    setWalletType(type);
  };

  const renderContent = () => {
    if (walletType === 'standard') {
      return (
        <StandardWalletDashboard 
          wallet={standardWallet} 
          setWallet={setStandardWallet} 
          onBack={() => setWalletType(null)}
        />
      );
    }
    if (walletType === 'hd') {
      return (
        <HDWalletDashboard 
          mnemonic={hdMnemonic}
          setMnemonic={setHdMnemonic}
          accounts={hdAccounts}
          setAccounts={setHdAccounts}
          onBack={() => setWalletType(null)}
        />
      );
    }

    // Landing View
    return (
      <div className="max-w-4xl mx-auto mt-20 px-4 animate-fade-in">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
            Secure Web3 Wallet
          </h1>
          <p className="text-gray-400 text-lg">
            Choose how you want to manage your blockchain wallet.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Standard Wallet Card */}
          <div 
            onClick={() => handleWalletSelect('standard')}
            className="glass-card p-8 cursor-pointer hover:border-blue-500/50 hover:shadow-blue-500/10 transition-all duration-300 group"
          >
            <div className="bg-blue-500/20 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Wallet className="w-8 h-8 text-blue-400" />
            </div>
            <h2 className="text-2xl font-bold mb-3">Standard Wallet</h2>
            <p className="text-gray-400 mb-6">
              Simple blockchain wallet management using a standard private key.
            </p>
            <button className="flex items-center text-blue-400 font-semibold group-hover:text-blue-300 transition-colors">
              Use Standard Wallet <ChevronRight className="w-5 h-5 ml-1" />
            </button>
          </div>

          {/* HD Wallet Card */}
          <div 
            onClick={() => handleWalletSelect('hd')}
            className="glass-card p-8 cursor-pointer hover:border-purple-500/50 hover:shadow-purple-500/10 transition-all duration-300 group"
          >
            <div className="bg-purple-500/20 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Globe className="w-8 h-8 text-purple-400" />
            </div>
            <h2 className="text-2xl font-bold mb-3">HD Wallet</h2>
            <p className="text-gray-400 mb-6">
              Generate and manage multiple deterministic accounts from one recovery phrase.
            </p>
            <button className="flex items-center text-purple-400 font-semibold group-hover:text-purple-300 transition-colors">
              Use HD Wallet <ChevronRight className="w-5 h-5 ml-1" />
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen">
      <Header walletType={walletType} />
      <main className="container mx-auto pb-12">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;
