const { ethers } = require("ethers");

// 1. Sepolia RPC URL
const RPC_URL = "https://ethereum-sepolia-rpc.publicnode.com";

// 2. Connect to Sepolia
const provider = new ethers.JsonRpcProvider(RPC_URL);

// 3. Sender private key
const PRIVATE_KEY = "0x7eb470af55f4228569f9a1d96e26ff36f643d5e0c172173be2263ad0da094b4a";

// 4. Create wallet and connect it to Sepolia
const wallet = new ethers.Wallet(PRIVATE_KEY, provider);

// 5. From address
const FROM_ADDRESS = wallet.address;

// 6. To address
const TO_ADDRESS = "0x21fb35807F282fDf91A624677D2ad9ca559546Fd";

async function sendTransaction() {

    console.log("From:", FROM_ADDRESS);
    console.log("To:", TO_ADDRESS);

    // Check sender balance
    const balance = await provider.getBalance(FROM_ADDRESS);

    console.log(
        "Balance:",
        ethers.formatEther(balance),+
        "Sepolia ETH"
    );

    // Transaction details
    const transaction = {
        to: TO_ADDRESS,
        value: ethers.parseEther("0.001")
    };

    // Send transaction
    const txResponse = await wallet.sendTransaction(transaction);

    console.log("Transaction Hash:", txResponse.hash);

    // Wait for confirmation
    const receipt = await txResponse.wait();

    console.log("Transaction confirmed!");
    console.log("Block Number:", receipt.blockNumber);
}

sendTransaction().catch((error) => {
    console.error("Transaction failed:");
    console.error(error);
});