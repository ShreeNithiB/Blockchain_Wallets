import { ethers } from "ethers";

// Standard Wallet
export const createStandardWallet = () => {
    const wallet = ethers.Wallet.createRandom();
    return {
        address: wallet.address,
        privateKey: wallet.privateKey,
        mnemonic: wallet.mnemonic.phrase
    };
};

export const importStandardWallet = (privateKey) => {
    try {
        const wallet = new ethers.Wallet(privateKey);
        return {
            address: wallet.address,
            privateKey: wallet.privateKey,
            success: true
        };
    } catch (error) {
        return { success: false, error: error.message };
    }
};

// HD Wallet
export const generateHDMnemonic = () => {
    const mnemonic = ethers.Mnemonic.fromEntropy(
        ethers.randomBytes(32)
    );
    return mnemonic.phrase;
};

export const deriveHDAccount = (mnemonicPhrase, index = 0) => {
    try {
        const path = `m/44'/60'/0'/0/${index}`;
        const account = ethers.HDNodeWallet.fromPhrase(
            mnemonicPhrase,
            undefined,
            path
        );
        return {
            index,
            path,
            address: account.address,
            privateKey: account.privateKey,
            success: true
        };
    } catch (error) {
        return { success: false, error: error.message };
    }
};
