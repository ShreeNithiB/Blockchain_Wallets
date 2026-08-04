const { ethers } = require("ethers");

// Generate a random mnemonic
const mnemonic = ethers.Mnemonic.fromEntropy(
    ethers.randomBytes(32)
);

console.log("Mnemonic:");
console.log(mnemonic.phrase);

// Generate 3 accounts from the same mnemonic
for (let i = 0; i < 3; i++) {

    const path = `m/44'/60'/0'/0/${i}`;

    // Create account from mnemonic and derivation path
    const account = ethers.HDNodeWallet.fromPhrase(
        mnemonic.phrase,
        undefined,
        path
    );

    console.log("\nAccount", i);
    console.log("Derivation Path:", path);
    console.log("Address:", account.address);
    console.log("Private Key:", account.privateKey);
}