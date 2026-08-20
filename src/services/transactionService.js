import { ethers } from "ethers";

// Sepolia RPC URL
const RPC_URL = "https://ethereum-sepolia-rpc.publicnode.com";

export const getBalance = async (address) => {
    try {
        const provider = new ethers.JsonRpcProvider(RPC_URL);
        const balance = await provider.getBalance(address);
        return {
            balance: ethers.formatEther(balance),
            success: true
        };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

export const sendTransaction = async (privateKey, toAddress, amountEth) => {
    try {
        const provider = new ethers.JsonRpcProvider(RPC_URL);
        const wallet = new ethers.Wallet(privateKey, provider);
        
        const transaction = {
            to: toAddress,
            value: ethers.parseEther(amountEth.toString())
        };
        
        const txResponse = await wallet.sendTransaction(transaction);
        
        // Return immediately with the hash, wait in the background or let the user handle wait
        return {
            hash: txResponse.hash,
            success: true,
            wait: () => txResponse.wait()
        };
    } catch (error) {
        return { success: false, error: error.message };
    }
};
